import type React from "react"

type FontVariant = "default" | "fashion" | "luxi" | "royalSerif"
type ColorVariant = "primary" | "secondary" | "accent" | "success" | "error"

interface FloatingInputProps {
  id: string
  label: string
  type?: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  icon?: React.ReactNode
  error?: string | null
  disabled?: boolean
  required?: boolean
  fontVariant?: FontVariant
  colorVariant?: ColorVariant
  placeholder?: string
}

const fontClasses: Record<FontVariant, string> = {
  default: "",
  fashion: "text-fashion",
  luxi: "text-luxi",
  royalSerif: "text-royalSerif",
}

const colorClasses: Record<ColorVariant, { border: string; focus: string; label: string }> = {
  primary: {
    border: "border-primary",
    focus: "focus:border-primary-light",
    label: "peer-focus:text-primary",
  },
  secondary: {
    border: "border-secondary",
    focus: "focus:border-secondary-light",
    label: "peer-focus:text-secondary",
  },
  accent: {
    border: "border-accent",
    focus: "focus:border-accent",
    label: "peer-focus:text-accent",
  },
  success: {
    border: "border-success",
    focus: "focus:border-success",
    label: "peer-focus:text-success",
  },
  error: {
    border: "border-error",
    focus: "focus:border-error",
    label: "peer-focus:text-error",
  },
}

export function FloatingInput({
  id,
  label,
  type = "text",
  value,
  onChange,
  icon,
  error,
  disabled = false,
  required = false,
  fontVariant = "default",
  colorVariant = "primary",
  placeholder = " ",
}: FloatingInputProps) {
  const fontClass = fontClasses[fontVariant]
  const colors = error ? colorClasses.error : colorClasses[colorVariant]

  return (
    <div className="relative w-full">
      <input
        type={type}
        id={id}
        value={value}
        onChange={onChange}
        disabled={disabled}
        required={required}
        className={`
          block rounded-t-lg px-2.5 pb-2.5 pt-5 w-full text-sm
          bg-bg text-default
          border-0 border-b-2 ${colors.border} ${colors.focus}
          appearance-none focus:outline-none focus:ring-0 peer
          transition-colors duration-300
          ${fontClass}
          ${disabled ? "opacity-50 cursor-not-allowed" : ""}
        `}
        placeholder={placeholder}
      />
      <label
        htmlFor={id}
        className={`
          absolute text-sm text-secondary
          duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-left start-2.5
          ${colors.label}
          peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0
          peer-focus:scale-75 peer-focus:-translate-y-4
          rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto
          ${fontClass}
          ${error ? "text-error" : ""}
        `}
      >
        {label} {required && <span className="text-error">*</span>}
      </label>
      {icon && <div className="absolute top-[25%] right-2.5 text-secondary">{icon}</div>}
      {error && <p className={`mt-1 text-xs text-error ${fontClass}`}>{error}</p>}
    </div>
  )
}
