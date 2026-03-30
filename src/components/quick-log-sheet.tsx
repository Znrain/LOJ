import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react'

type QuickLogSheetProps = {
  activityName: string
  isOpen: boolean
  onClose: () => void
  onSave: (payload: {
    durationMinutes?: number
    note?: string
    photoUrls?: string[]
  }) => void
}

export function QuickLogSheet({
  activityName,
  isOpen,
  onClose,
  onSave,
}: QuickLogSheetProps) {
  const [duration, setDuration] = useState('')
  const [note, setNote] = useState('')
  const [photoUrls, setPhotoUrls] = useState<string[]>([])
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    if (!isOpen) {
      setDuration('')
      setNote('')
      setPhotoUrls([])
    }
  }, [isOpen])

  useEffect(() => {
    return () => {
      photoUrls.forEach((url) => URL.revokeObjectURL(url))
    }
  }, [photoUrls])

  const canSave = useMemo(() => duration.trim() || note.trim() || photoUrls.length > 0, [duration, note, photoUrls.length])

  if (!isOpen) {
    return null
  }

  const handleFilesSelected = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? [])
    const nextUrls = files.map((file) => URL.createObjectURL(file))

    setPhotoUrls((current) => [...current, ...nextUrls].slice(0, 6))
  }

  const handleSave = () => {
    onSave({
      durationMinutes: duration.trim() ? Number(duration) : undefined,
      note: note.trim() || undefined,
      photoUrls: photoUrls.length > 0 ? photoUrls : undefined,
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/54 px-4 pb-4 pt-10 backdrop-blur-[8px]">
      <button type="button" aria-label="Close sheet" className="absolute inset-0" onClick={onClose} />

      <section className="relative z-10 w-full max-w-[420px] rounded-[32px] border border-[rgba(255,255,255,0.09)] bg-[linear-gradient(180deg,rgba(25,25,28,0.94)_0%,rgba(18,18,20,0.98)_100%)] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.42),0_0_0_1px_rgba(255,255,255,0.03)] backdrop-blur-3xl">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 rounded-t-[32px] bg-[radial-gradient(circle_at_top,rgba(255,122,26,0.18),transparent_52%)]" />
        <div className="relative mx-auto mb-4 h-1.5 w-12 rounded-full bg-white/12" />
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-text-tertiary">
              Quick log
            </p>
            <h3 className="mt-2 text-[22px] font-semibold tracking-[-0.04em] text-text-primary">
              {activityName}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[13px] font-medium text-text-secondary"
          >
            关闭
          </button>
        </div>

        <div className="relative mt-5 space-y-4">
          <div className="rounded-[24px] border border-white/8 bg-white/[0.045] p-4 backdrop-blur-2xl">
            <label className="block text-[12px] font-medium uppercase tracking-[0.14em] text-text-tertiary">
              Duration
            </label>
            <div className="mt-3 flex items-center gap-3">
              <input
                inputMode="numeric"
                value={duration}
                onChange={(event) => setDuration(event.target.value.replace(/[^\d]/g, ''))}
                placeholder="40"
                className="w-full rounded-[18px] border border-white/8 bg-black/20 px-4 py-3 text-[18px] font-semibold tracking-[-0.03em] text-text-primary outline-none placeholder:text-text-tertiary"
              />
              <span className="text-[14px] font-medium text-text-secondary">min</span>
            </div>
          </div>

          <div className="rounded-[24px] border border-white/8 bg-white/[0.045] p-4 backdrop-blur-2xl">
            <label className="block text-[12px] font-medium uppercase tracking-[0.14em] text-text-tertiary">
              Note
            </label>
            <textarea
              value={note}
              onChange={(event) => setNote(event.target.value)}
              rows={3}
              placeholder="今天状态如何，练了什么，或者简单记一句。"
              className="mt-3 w-full resize-none rounded-[18px] border border-white/8 bg-black/20 px-4 py-3 text-[15px] leading-6 text-text-primary outline-none placeholder:text-text-tertiary"
            />
          </div>

          <div className="rounded-[24px] border border-white/8 bg-white/[0.045] p-4 backdrop-blur-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-text-tertiary">
                  Photo
                </p>
                <p className="mt-2 text-[13px] leading-5 text-text-secondary">
                  当前先用移动端风格原型。点击后调用系统相册选择，后续可接真实权限与最近照片读取。
                </p>
              </div>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="shrink-0 rounded-full border border-[rgba(255,166,92,0.18)] bg-accent-soft px-4 py-2 text-[13px] font-medium text-accent-strong shadow-[var(--glow-accent)]"
              >
                添加照片
              </button>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleFilesSelected}
            />

            <div className="mt-4 flex gap-2.5 overflow-x-auto pb-1">
              {photoUrls.length > 0 ? (
                photoUrls.map((url) => (
                  <img
                    key={url}
                    src={url}
                    alt="Selected"
                    className="h-20 w-20 rounded-[18px] border border-white/10 object-cover shadow-[0_10px_24px_rgba(0,0,0,0.24)]"
                  />
                ))
              ) : (
                <>
                  <div className="flex h-20 w-20 items-center justify-center rounded-[18px] border border-dashed border-line-strong bg-black/20 text-[12px] text-text-tertiary">
                    最近照片
                  </div>
                  <div className="flex h-20 w-20 items-center justify-center rounded-[18px] border border-dashed border-line-strong bg-black/20 text-[12px] text-text-tertiary">
                    相册入口
                  </div>
                  <div className="flex h-20 w-20 items-center justify-center rounded-[18px] border border-dashed border-line-strong bg-black/20 text-[12px] text-text-tertiary">
                    已选预览
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="mt-5 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-[20px] border border-white/10 bg-white/[0.04] px-4 py-3 text-[15px] font-medium text-text-secondary"
          >
            取消
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="flex-1 rounded-[20px] border border-[rgba(255,166,92,0.22)] bg-[linear-gradient(180deg,#ff7f22_0%,#f06a0a_100%)] px-4 py-3 text-[15px] font-medium text-white shadow-[var(--glow-accent)] disabled:opacity-70"
          >
            {canSave ? '保存记录' : '仅记录一次'}
          </button>
        </div>
      </section>
    </div>
  )
}
