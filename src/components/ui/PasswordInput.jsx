import { useState } from 'react'
import { RiEyeLine, RiEyeOffLine } from 'react-icons/ri'

const defaultInputCls =
  'w-full bg-white/[0.04] border border-glass-border text-cream pl-4 pr-11 py-3 text-sm focus:border-primary outline-none transition-colors placeholder:text-slate/40'

export default function PasswordInput({
  register,
  name = 'password',
  id,
  error,
  placeholder = '••••••••',
  disabled = false,
  className = defaultInputCls,
  autoComplete = 'current-password',
}) {
  const [visible, setVisible] = useState(false)
  const inputId = id || name

  return (
    <div>
      <div className="relative">
        <input
          {...register(name)}
          id={inputId}
          type={visible ? 'text' : 'password'}
          placeholder={placeholder}
          disabled={disabled}
          autoComplete={autoComplete}
          className={className}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          disabled={disabled}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate hover:text-cream transition-colors p-1 touch-manipulation"
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
          aria-controls={inputId}
        >
          {visible ? (
            <RiEyeOffLine size={18} aria-hidden="true" />
          ) : (
            <RiEyeLine size={18} aria-hidden="true" />
          )}
        </button>
      </div>
      {error && <p className="text-red-400 text-xs mt-1" role="alert">{error}</p>}
    </div>
  )
}
