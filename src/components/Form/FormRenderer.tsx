'use client'

import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { RichText as LexicalRichText } from '@payloadcms/richtext-lexical/react'
import { useRouter } from 'next/navigation'
import { type FormEvent, useState } from 'react'

import type { Form } from '@/payload-types'
import { cn } from '@/lib/utils'

type Props = {
  form: Form
  /** "inline" lays the fields out in one row (the "Request a callback" strip). */
  layout?: 'stack' | 'inline'
  /** "dark" for forms on the charcoal background (white labels). */
  tone?: 'light' | 'dark'
  submitLabel?: string
  submitStyle?: 'red' | 'yellow'
  extraData?: Record<string, string>
  className?: string
}

type FormField = NonNullable<Form['fields']>[number]
type AnyField = FormField & {
  name?: string
  label?: string | null
  required?: boolean | null
  width?: number | null
  placeholder?: string | null
  hideLabel?: boolean | null
  options?: { label: string; value: string; id?: string | null }[] | null
  defaultValue?: unknown
}

const widthClass = (f: AnyField, layout: Props['layout']) => {
  if (layout === 'inline') return 'col-span-12 lg:col-span-4'
  if (['textarea', 'message', 'checkbox', 'checkboxes'].includes(f.blockType)) return 'col-span-12'
  if (f.width && f.width <= 50) return 'col-span-12 sm:col-span-6'
  return 'col-span-12'
}

export function FormRenderer({
  form,
  layout = 'stack',
  tone = 'light',
  submitLabel,
  submitStyle,
  extraData,
  className,
}: Props) {
  const router = useRouter()
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const [error, setError] = useState<string | null>(null)

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    if (fd.get('website')) return // honeypot
    // A required tick-box group needs at least one choice
    const missing = (form.fields || []).find(
      (f) => f.blockType === 'checkboxes' && (f as AnyField).required && !fd.getAll((f as AnyField).name as string).length,
    ) as AnyField | undefined
    if (missing) {
      setStatus('error')
      setError(`Please choose at least one option for "${missing.label}".`)
      return
    }
    setStatus('loading')
    setError(null)
    const submissionData = (form.fields || [])
      .filter((f) => 'name' in f && f.name)
      .map((f) => {
        const name = (f as AnyField).name as string
        if (f.blockType === 'checkboxes') return { field: name, value: fd.getAll(name).join(', ') }
        const v = fd.get(name)
        return { field: name, value: f.blockType === 'checkbox' ? (v ? 'Yes' : 'No') : String(v ?? '') }
      })
    for (const [field, value] of Object.entries(extraData || {})) submissionData.push({ field, value })
    try {
      const res = await fetch('/api/form-submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ form: form.id, submissionData }),
      })
      if (!res.ok) throw new Error((await res.json().catch(() => null))?.errors?.[0]?.message || 'Something went wrong')
      if (form.confirmationType === 'redirect' && form.redirect?.url) {
        router.push(form.redirect.url)
        return
      }
      setStatus('done')
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Something went wrong. Please call us instead.')
    }
  }

  const dark = tone === 'dark'

  if (status === 'done') {
    return (
      <div className={cn('rounded-sm p-6', dark ? 'bg-white/10 text-white' : 'bg-secondary text-tertiary', className)}>
        {form.confirmationMessage ? (
          <LexicalRichText data={form.confirmationMessage as SerializedEditorState} className="wysiwyg" />
        ) : (
          <p className="mb-0 font-bold">Thanks! A member of our team will be in touch shortly.</p>
        )}
      </div>
    )
  }

  const style = submitStyle || (layout === 'inline' ? 'yellow' : 'red')

  return (
    <form onSubmit={onSubmit} className={cn('grid grid-cols-12 gap-x-4 gap-y-4', className)}>
      {(form.fields || []).map((raw, i) => {
        const f = raw as AnyField
        const key = f.name || `f${i}`
        const id = `${form.id}-${key}`
        const wrap = widthClass(f, layout)
        const label =
          f.label && f.blockType !== 'checkbox' ? (
            <label
              htmlFor={id}
              className={cn('form-label', (f.hideLabel || layout === 'inline') && 'sr-only', dark && 'text-white')}
            >
              {f.label}
              {f.required ? <span className="req"> *</span> : null}
            </label>
          ) : null
        const common = {
          id,
          name: f.name,
          required: Boolean(f.required),
          className: 'form-input',
          placeholder: f.placeholder || undefined,
        }
        switch (f.blockType) {
          case 'message':
            return (
              <div key={i} className="col-span-12">
                {'message' in f && f.message ? (
                  <LexicalRichText data={f.message as SerializedEditorState} className="wysiwyg" />
                ) : null}
              </div>
            )
          case 'textarea':
            return (
              <div key={i} className={wrap}>
                {label}
                <textarea {...common} rows={5} defaultValue={(f.defaultValue as string) ?? undefined} />
              </div>
            )
          case 'select':
            return (
              <div key={i} className={wrap}>
                {label}
                <select {...common} defaultValue={(f.defaultValue as string) ?? ''}>
                  <option value="" disabled>
                    {f.placeholder || f.label || 'Select…'}
                  </option>
                  {(f.options || []).map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>
            )
          case 'checkboxes':
            return (
              <fieldset key={i} className={wrap}>
                <legend className={cn('form-label', dark && 'text-white')}>
                  {f.label}
                  {f.required ? <span className="req"> *</span> : null}
                </legend>
                <div className={cn('grid grid-cols-2 gap-2 sm:grid-cols-3', dark ? 'text-white' : 'text-tertiary')}>
                  {(f.options || []).map((o) => (
                    <label key={o.value} className="pill-check">
                      <input type="checkbox" name={f.name} value={o.value} />
                      <span>{o.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            )
          case 'checkbox':
            return (
              <div key={i} className={cn(wrap, 'flex items-start gap-2')}>
                <input
                  {...common}
                  type="checkbox"
                  className="mt-1.5 h-4 w-4 flex-none accent-primary"
                  defaultChecked={Boolean(f.defaultValue)}
                />
                <label htmlFor={id} className={cn('text-sm', dark ? 'text-white' : 'text-tertiary')}>
                  {f.label}
                  {f.required ? <span className="text-primary"> *</span> : null}
                </label>
              </div>
            )
          case 'email':
          case 'number':
          case 'text':
          default:
            return (
              <div key={i} className={wrap}>
                {label}
                <input
                  {...common}
                  type={
                    f.blockType === 'email'
                      ? 'email'
                      : f.blockType === 'number'
                        ? 'number'
                        : f.name === 'phone'
                          ? 'tel'
                          : 'text'
                  }
                  defaultValue={f.defaultValue != null ? String(f.defaultValue) : undefined}
                />
              </div>
            )
        }
      })}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className={layout === 'inline' ? 'col-span-12 lg:col-span-4' : 'col-span-12 mt-2'}>
        <button
          type="submit"
          className={cn('button !w-full', style === 'red' ? 'button--red' : 'button--yellow', layout === 'inline' && '!py-5')}
          disabled={status === 'loading'}
        >
          {status === 'loading' ? 'Sending…' : submitLabel || form.submitButtonLabel || 'Submit'}
        </button>
      </div>
      {error ? (
        <p className={cn('col-span-12 mb-0 text-sm font-bold', dark ? 'text-secondary' : 'text-primary')}>{error}</p>
      ) : null}
    </form>
  )
}
