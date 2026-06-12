import { useState, useEffect } from 'react'
interface BottomSheetProps { children: React.ReactNode
label: string}
export function BottomSheet({ children, label }: BottomSheetProps) { const [open, setOpen] = useState(false)
useEffect(() => { if (open) { document.body.style.overflow = 'hidden' } else { document.body.style.overflow = '' }
return () => { document.body.style.overflow = '' } }, [open])
return ( <> <button
onClick={() => setOpen(true)}
style={{ padding: '10px 18px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--accent-border)', background: 'var(--accent-bg)', color: 'var(--accent)', fontSize: 13, fontWeight: 600, cursor: 'pointer', width: '100%', }} > {label} </button> {open && ( <> <div
onClick={() => setOpen(false)}
style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.35)', zIndex: 90, animation: 'fadeIn 0.2s ease', }} /> <div
style={{ position: 'fixed', bottom: 0, left: 0, right: 0, maxHeight: '70vh', background: 'var(--bg-card)', borderTopLeftRadius: 'var(--radius-xl)', borderTopRightRadius: 'var(--radius-xl)', padding: 20, zIndex: 100, overflowY: 'auto', boxShadow: '0 -8px 30px rgba(0,0,0,0.15)', animation: 'slideUp 0.25s ease', }} > <div
style={{ width: 40, height: 4, borderRadius: 2, background: 'var(--border)', margin: '0 auto 16px', }} /> <button
onClick={() => setOpen(false)}
style={{ position: 'absolute', top: 14, right: 18, border: 'none', background: 'var(--code-bg)', borderRadius: '50%', width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, cursor: 'pointer', color: 'var(--text)', lineHeight: 1, }} > &times; </button> {children} </div> </> )} </> )}