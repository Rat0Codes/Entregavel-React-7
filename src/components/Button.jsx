function Button({ children, variant = 'primary', ...props }) {
  const estilos = variant === 'secondary' ? 'border border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800' : 'bg-purplex text-white hover:bg-violet-700'
  return <button {...props} className={`rounded-xl px-4 py-2.5 text-sm font-bold transition ${estilos} ${props.className || ''}`}>{children}</button>
}

export default Button
