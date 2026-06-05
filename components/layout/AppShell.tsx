interface AppShellProps {
  title: string
  nav: React.ReactNode
  children: React.ReactNode
}

export function AppShell({ title, nav, children }: AppShellProps) {
  return (
    <div className="app-shell">
      <div className="app-titlebar">
        <div className="tc tc-r" />
        <div className="tc tc-y" />
        <div className="tc tc-g" />
        <div className="tbt">{title}</div>
      </div>
      {nav}
      {children}
    </div>
  )
}
