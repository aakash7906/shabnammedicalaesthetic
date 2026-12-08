import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Calendar,
  Camera,
  CheckCircle2,
  Clock,
  Layers,
  RotateCcw,
  ScanFace,
  Sparkles,
  Upload,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useLanguage } from '@/context/LanguageContext'
import {
  GUIDED_CONCERNS,
  buildFaceScanReport,
  type ConditionSeverity,
  type FaceConditionMetric,
  type FaceScanReport,
} from '@/data/faceScanData'
import { analyzeFacialSource } from '@/lib/faceImageAnalyzer'
import { cn } from '@/lib/utils'

type InputMode = 'camera' | 'upload'
type ScanPhase = 'setup' | 'scanning' | 'results'

const SCAN_STAGES = [
  {
    en: 'Mapping facial landmarks & symmetry...',
    fr: 'Cartographie des repères faciaux...',
  },
  {
    en: 'Evaluating skin hydration & pore texture...',
    fr: 'Analyse de l’hydratation et des pores...',
  },
  {
    en: 'Assessing fine lines, volume & tone...',
    fr: 'Évaluation des ridules, du volume et du teint...',
  },
  {
    en: 'Matching single & combination treatments...',
    fr: 'Sélection des traitements simples et combinés...',
  },
]

function getSeverityBadge(severity: ConditionSeverity, t: (en: string, fr: string) => string) {
  switch (severity) {
    case 'optimal':
      return {
        label: t('Optimal', 'Optimal'),
        className: 'bg-success/15 text-success border-success/30',
      }
    case 'mild':
      return {
        label: t('Mild', 'Léger'),
        className: 'bg-accent text-accent-foreground border-primary/30',
      }
    case 'moderate':
      return {
        label: t('Moderate', 'Modéré'),
        className: 'bg-warning/15 text-warning border-warning/30',
      }
    case 'focus':
      return {
        label: t('Priority Focus', 'Priorité'),
        className: 'bg-destructive/15 text-destructive border-destructive/30',
      }
  }
}

export function FaceScanPage() {
  const { lang, t } = useLanguage()

  const [inputMode, setInputMode] = useState<InputMode>('camera')
  const [phase, setPhase] = useState<ScanPhase>('setup')
  const [scanStageIndex, setScanStageIndex] = useState(0)

  const [cameraActive, setCameraActive] = useState(false)
  const [cameraError, setCameraError] = useState<string | null>(null)
  const [uploadedPreview, setUploadedPreview] = useState<string | null>(null)
  const [selectedConcerns, setSelectedConcerns] = useState<FaceConditionMetric['id'][]>([])
  const [report, setReport] = useState<FaceScanReport | null>(null)

  const videoRef = useRef<HTMLVideoElement | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const uploadedImgRef = useRef<HTMLImageElement | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const scanTimerRef = useRef<number | null>(null)

  function stopCamera() {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }
    setCameraActive(false)
  }

  async function startCamera() {
    setCameraError(null)
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError(
        t(
          'Camera is not supported in this browser. Please upload a photo instead.',
          'La caméra n’est pas prise en charge par ce navigateur. Veuillez téléverser une photo.',
        ),
      )
      return
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 720 }, height: { ideal: 720 } },
        audio: false,
      })
      streamRef.current = stream
      setCameraActive(true)
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
      }
    } catch {
      setCameraError(
        t(
          'Camera permission was denied or unavailable. You can upload a selfie instead.',
          'L’accès à la caméra a été refusé ou est indisponible. Vous pouvez téléverser un selfie à la place.',
        ),
      )
      setCameraActive(false)
    }
  }

  useEffect(() => {
    if (phase !== 'setup' || inputMode !== 'camera') {
      return
    }

    let cancelled = false

    async function initCamera() {
      if (!navigator.mediaDevices?.getUserMedia) {
        if (!cancelled) {
          setCameraError(
            t(
              'Camera is not supported in this browser. Please upload a photo instead.',
              'La caméra n’est pas prise en charge par ce navigateur. Veuillez téléverser une photo.',
            ),
          )
        }
        return
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: { ideal: 720 }, height: { ideal: 720 } },
          audio: false,
        })
        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop())
          return
        }
        streamRef.current = stream
        setCameraError(null)
        setCameraActive(true)
        if (videoRef.current) {
          videoRef.current.srcObject = stream
          await videoRef.current.play()
        }
      } catch {
        if (!cancelled) {
          setCameraError(
            t(
              'Camera permission was denied or unavailable. You can upload a selfie instead.',
              'L’accès à la caméra a été refusé ou est indisponible. Vous pouvez téléverser un selfie à la place.',
            ),
          )
          setCameraActive(false)
        }
      }
    }

    void initCamera()

    return () => {
      cancelled = true
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop())
        streamRef.current = null
      }
      setCameraActive(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputMode, phase])

  useEffect(() => {
    return () => {
      if (scanTimerRef.current) {
        window.clearInterval(scanTimerRef.current)
      }
    }
  }, [])

  function toggleConcern(metricKey: FaceConditionMetric['id']) {
    setSelectedConcerns((prev) => {
      if (prev.includes(metricKey)) {
        return prev.filter((item) => item !== metricKey)
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), metricKey]
      }
      return [...prev, metricKey]
    })
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedPreview(reader.result)
      }
    }
    reader.readAsDataURL(file)
  }

  function runScanSequence(nextReport: FaceScanReport) {
    setPhase('scanning')
    setScanStageIndex(0)

    if (scanTimerRef.current) {
      window.clearInterval(scanTimerRef.current)
    }

    let stage = 0
    scanTimerRef.current = window.setInterval(() => {
      stage += 1
      if (stage < SCAN_STAGES.length) {
        setScanStageIndex(stage)
      } else {
        if (scanTimerRef.current) {
          window.clearInterval(scanTimerRef.current)
          scanTimerRef.current = null
        }
        setReport(nextReport)
        setPhase('results')
      }
    }, 550)
  }

  function handleStartCameraScan() {
    if (!videoRef.current || !cameraActive) return
    const { rawScores, previewDataUrl } = analyzeFacialSource(videoRef.current, selectedConcerns)
    const nextReport = buildFaceScanReport({
      rawScores,
      scanMode: 'camera',
      capturedImageUrl: previewDataUrl,
    })
    stopCamera()
    runScanSequence(nextReport)
  }

  function handleStartUploadScan() {
    if (!uploadedImgRef.current || !uploadedPreview) return
    const { rawScores, previewDataUrl } = analyzeFacialSource(
      uploadedImgRef.current,
      selectedConcerns,
    )
    const nextReport = buildFaceScanReport({
      rawScores,
      scanMode: 'upload',
      capturedImageUrl: previewDataUrl || uploadedPreview,
    })
    runScanSequence(nextReport)
  }

  function handleReset() {
    setReport(null)
    setPhase('setup')
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-5 sm:px-6 sm:py-10">
      {/* Page Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <Badge variant="accent" className="gap-1.5">
            <ScanFace className="h-3.5 w-3.5" />
            {t('AI-Assisted Skin Diagnostic', 'Diagnostic Cutané Assisté')}
          </Badge>
          <h1 className="font-serif text-3xl font-semibold text-foreground sm:text-4xl">
            {t('Facial Condition Scanner', 'Scanner Facial & Diagnostic')}
          </h1>
        </div>

        {phase === 'results' && (
          <Button variant="outline" size="sm" onClick={handleReset} className="self-start sm:self-auto">
            <RotateCcw className="h-4 w-4" />
            {t('New Scan', 'Nouveau Scan')}
          </Button>
        )}
      </div>

      {/* PHASE 1: SETUP & CAPTURE */}
      {phase === 'setup' && (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Scanner Viewport */}
          <Card className="overflow-hidden lg:col-span-7">
            <CardContent className="p-4 sm:p-6">
              {/* Mode Switcher */}
              <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-border bg-secondary p-1">
                {(
                  [
                    { id: 'camera', label: t('Live Camera', 'Caméra'), icon: Camera },
                    { id: 'upload', label: t('Upload Photo', 'Photo'), icon: Upload },
                  ] as const
                ).map((mode) => {
                  const Icon = mode.icon
                  const active = inputMode === mode.id
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setInputMode(mode.id)}
                      className={cn(
                        'flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-all cursor-pointer sm:text-sm',
                        active
                          ? 'bg-card text-foreground shadow-xs'
                          : 'text-muted-foreground hover:text-foreground',
                      )}
                    >
                      <Icon className="h-3.5 w-3.5 text-primary" />
                      <span>{mode.label}</span>
                    </button>
                  )
                })}
              </div>

              {/* Viewport Area */}
              <div className="relative mt-4 aspect-[4/4.3] w-full overflow-hidden rounded-2xl border border-border bg-inverted text-inverted-foreground sm:aspect-[4/3.6]">
                {inputMode === 'camera' && (
                  <>
                    <video
                      ref={videoRef}
                      playsInline
                      muted
                      className={cn(
                        'h-full w-full -scale-x-100 object-cover transition-opacity duration-300',
                        cameraActive ? 'opacity-100' : 'opacity-0',
                      )}
                    />
                    {/* Facial Guide Oval Overlay */}
                    {cameraActive && (
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                        <div className="relative h-[72%] w-[56%] rounded-[50%] border-2 border-dashed border-primary/80 shadow-[0_0_0_9999px_rgba(20,18,16,0.35)]">
                          <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-inverted/90 px-3 py-0.5 text-[10px] font-medium uppercase tracking-wider text-primary border border-primary/40">
                            {t('Align Face Here', 'Alignez le visage')}
                          </span>
                        </div>
                      </div>
                    )}
                    {!cameraActive && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/20 text-primary">
                          <Camera className="h-7 w-7" />
                        </div>
                        <p className="mt-4 font-serif text-xl font-semibold">
                          {cameraError
                            ? t('Camera Unavailable', 'Caméra Indisponible')
                            : t('Starting Front Camera...', 'Activation de la caméra...')}
                        </p>
                        <p className="mt-1.5 max-w-xs text-xs text-inverted-foreground/75">
                          {cameraError ??
                            t(
                              'Allow camera access for a real-time facial scan, or switch to Upload Photo.',
                              'Autorisez la caméra pour un scan en temps réel, ou passez à Photo.',
                            )}
                        </p>
                        <div className="mt-4 flex flex-wrap justify-center gap-2">
                          <Button size="sm" variant="secondary" onClick={() => void startCamera()}>
                            {t('Retry Camera', 'Réessayer')}
                          </Button>
                        </div>
                      </div>
                    )}
                  </>
                )}

                {inputMode === 'upload' && (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    {uploadedPreview ? (
                      <>
                        <img
                          ref={uploadedImgRef}
                          src={uploadedPreview}
                          alt={t('Uploaded face preview', 'Aperçu du visage')}
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                          <div className="h-[72%] w-[56%] rounded-[50%] border-2 border-primary/80 shadow-[0_0_0_9999px_rgba(20,18,16,0.3)]" />
                        </div>
                        <Button
                          type="button"
                          size="sm"
                          variant="secondary"
                          onClick={() => fileInputRef.current?.click()}
                          className="absolute bottom-3 right-3 z-10"
                        >
                          {t('Change Photo', 'Changer')}
                        </Button>
                      </>
                    ) : (
                      <>
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/20 text-primary">
                          <Upload className="h-7 w-7" />
                        </div>
                        <p className="mt-4 font-serif text-xl font-semibold">
                          {t('Upload a Clear Selfie', 'Importer un Selfie Net')}
                        </p>
                        <p className="mt-1.5 max-w-xs text-xs text-inverted-foreground/75">
                          {t(
                            'Natural lighting, front-facing, minimal makeup gives the most accurate skin assessment.',
                            'Une lumière naturelle, de face et sans maquillage offre l’analyse la plus précise.',
                          )}
                        </p>
                        <Button
                          type="button"
                          size="sm"
                          className="mt-4"
                          onClick={() => fileInputRef.current?.click()}
                        >
                          <Upload className="h-4 w-4" />
                          {t('Choose Image', 'Choisir une Image')}
                        </Button>
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Primary Scan Action */}
              <div className="mt-4">
                {inputMode === 'camera' && (
                  <Button
                    size="lg"
                    className="w-full"
                    disabled={!cameraActive}
                    onClick={handleStartCameraScan}
                  >
                    <ScanFace className="h-5 w-5" />
                    {t('Scan My Face Now', 'Scanner Mon Visage')}
                  </Button>
                )}
                {inputMode === 'upload' && (
                  <Button
                    size="lg"
                    className="w-full"
                    disabled={!uploadedPreview}
                    onClick={handleStartUploadScan}
                  >
                    <ScanFace className="h-5 w-5" />
                    {t('Analyze Uploaded Photo', 'Analyser la Photo')}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Right Panel: Optional Concern Priorities & Scan Tips */}
          <div className="space-y-4 lg:col-span-5">
            <Card>
              <CardContent className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-serif text-xl font-semibold text-card-foreground">
                    {t('Focus Areas', 'Priorités Ciblées')}
                  </h2>
                  <span className="text-xs font-medium text-muted-foreground">
                    {selectedConcerns.length}/3
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
                  {GUIDED_CONCERNS.map((concern) => {
                    const selected = selectedConcerns.includes(concern.metricKey)
                    return (
                      <button
                        key={concern.id}
                        type="button"
                        onClick={() => toggleConcern(concern.metricKey)}
                        className={cn(
                          'flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-all cursor-pointer sm:text-sm',
                          selected
                            ? 'border-primary bg-accent text-accent-foreground shadow-xs'
                            : 'border-border bg-card text-foreground hover:bg-secondary/60',
                        )}
                      >
                        <span>{lang === 'fr' ? concern.labelFr : concern.labelEn}</span>
                        <CheckCircle2
                          className={cn(
                            'h-4 w-4 shrink-0 transition-opacity',
                            selected ? 'text-primary opacity-100' : 'opacity-20',
                          )}
                        />
                      </button>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* PHASE 2: SCANNING ANIMATION */}
      {phase === 'scanning' && (
        <Card className="mx-auto mt-8 max-w-lg overflow-hidden">
          <CardContent className="p-6 text-center sm:p-8">
            <div className="relative mx-auto flex h-64 w-52 items-center justify-center overflow-hidden rounded-[44%] border-2 border-primary/70 bg-inverted text-inverted-foreground shadow-lg">
              {uploadedPreview && inputMode === 'upload' ? (
                <img
                  src={uploadedPreview}
                  alt=""
                  className="h-full w-full object-cover opacity-75"
                />
              ) : (
                <ScanFace className="h-20 w-20 text-primary/80" />
              )}
              <div className="animate-scan-sweep absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent shadow-[0_0_16px_2px_rgba(179,135,70,0.85)]" />
            </div>

            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              {t('Analyzing Facial Zones', 'Analyse des Zones Faciales')}
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold text-foreground">
              {lang === 'fr'
                ? SCAN_STAGES[scanStageIndex].fr
                : SCAN_STAGES[scanStageIndex].en}
            </h2>

            <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full rounded-full bg-primary transition-all duration-500"
                style={{ width: `${((scanStageIndex + 1) / SCAN_STAGES.length) * 100}%` }}
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* PHASE 3: DIAGNOSTIC RESULTS & RECOMMENDATIONS */}
      {phase === 'results' && report && (
        <div className="mt-6 space-y-8">
          {/* Overall Score & Summary Hero */}
          <Card className="overflow-hidden border border-primary/30 bg-gradient-to-br from-card via-secondary/80 to-accent/70 text-foreground shadow-md">
            <CardContent className="grid gap-6 p-5 sm:p-8 md:grid-cols-12 md:items-center">
              <div className="flex items-center gap-5 md:col-span-4">
                {report.capturedImageUrl ? (
                  <img
                    src={report.capturedImageUrl}
                    alt={t('Scanned face', 'Visage analysé')}
                    className="h-24 w-24 shrink-0 rounded-2xl border-2 border-primary object-cover sm:h-28 sm:w-28"
                  />
                ) : (
                  <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-primary/40 bg-primary/15 text-primary sm:h-28 sm:w-28">
                    <ScanFace className="h-11 w-11" />
                  </div>
                )}

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                    {t('Skin Health Index', 'Indice Cutané')}
                  </p>
                  <div className="mt-1 flex items-baseline gap-1">
                    <span className="font-serif text-4xl font-bold text-foreground sm:text-5xl">
                      {report.overallScore}
                    </span>
                    <span className="text-sm text-muted-foreground">/ 100</span>
                  </div>
                  <Badge variant="default" className="mt-2">
                    {lang === 'fr' ? report.skinTypeFr : report.skinTypeEn}
                  </Badge>
                </div>
              </div>

              <div className="md:col-span-8">
                <div className="grid grid-cols-3 gap-2.5">
                  {report.zones.map((zone) => (
                    <div
                      key={zone.id}
                      className="rounded-xl border border-border bg-card/85 p-3 shadow-xs"
                    >
                      <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                        {lang === 'fr' ? zone.zoneFr.split(' ')[0] : zone.zoneEn.split(' ')[0]}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-primary">
                        {zone.score}/100
                      </p>
                      <p className="mt-0.5 truncate text-[11px] text-foreground">
                        {lang === 'fr' ? zone.statusFr : zone.statusEn}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Best Treatment Recommendations: Combination vs Single */}
          <section className="space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-foreground sm:text-3xl">
              {t('Best Treatment Plan', 'Plan de Traitement Idéal')}
            </h2>

            <Tabs defaultValue="combination">
              <TabsList className="grid w-full max-w-md grid-cols-2">
                <TabsTrigger value="combination" className="gap-1.5">
                  <Layers className="h-4 w-4" />
                  {t('Combination Plan', 'Plan Combiné')}
                </TabsTrigger>
                <TabsTrigger value="single" className="gap-1.5">
                  <Sparkles className="h-4 w-4" />
                  {t('Single Treatment', 'Traitement Unique')}
                </TabsTrigger>
              </TabsList>

              {/* Combination Protocol Tab */}
              <TabsContent value="combination">
                <Card className="border-primary/40 shadow-md">
                  <CardContent className="space-y-6 p-5 sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="default">
                            {t('Best Synergy • Recommended', 'Meilleure Synergie • Recommandé')}
                          </Badge>
                          <Badge variant="outline">
                            {report.combinationProtocol.matchScore}% {t('Match', 'Compatibilité')}
                          </Badge>
                        </div>
                        <h3 className="font-serif text-2xl font-semibold text-foreground sm:text-3xl">
                          {lang === 'fr'
                            ? report.combinationProtocol.titleFr
                            : report.combinationProtocol.titleEn}
                        </h3>
                        <p className="text-sm font-medium text-primary">
                          {lang === 'fr'
                            ? report.combinationProtocol.subtitleFr
                            : report.combinationProtocol.subtitleEn}
                        </p>
                      </div>
                    </div>

                    {/* 3-Step Protocol Cards */}
                    <div className="grid gap-3 md:grid-cols-3">
                      {report.combinationProtocol.steps.map((step) => (
                        <div
                          key={step.stepNumber}
                          className="flex flex-col justify-between rounded-2xl border border-border bg-secondary/40 p-4"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex h-6 items-center rounded-full bg-primary px-2.5 text-[11px] font-semibold text-primary-foreground">
                                {t(`Step ${step.stepNumber}`, `Étape ${step.stepNumber}`)}
                              </span>
                              <span className="text-[11px] font-medium text-muted-foreground">
                                {lang === 'fr' ? step.timingFr : step.timingEn}
                              </span>
                            </div>
                            <h4 className="mt-2.5 font-serif text-lg font-semibold text-foreground">
                              {step.service.shortName}
                            </h4>
                          </div>

                          <Link
                            to={`/services/${step.service.slug}`}
                            className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                          >
                            {t('Details', 'Détails')}
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-end border-t border-border pt-4">
                      <Button asChild size="lg" className="w-full sm:w-auto">
                        <Link
                          to={`/book?service=${report.combinationProtocol.steps[0]?.service.slug ?? 'skin-analyzing'}`}
                        >
                          <Calendar className="h-4 w-4" />
                          {t('Book Combination Consult', 'Réserver Plan Combiné')}
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Single Best Treatment Tab */}
              <TabsContent value="single">
                <Card className="shadow-md">
                  <CardContent className="grid gap-6 p-5 sm:p-7 md:grid-cols-12 md:items-center">
                    <div className="overflow-hidden rounded-2xl border border-border md:col-span-5">
                      <img
                        src={report.singleRecommendation.service.image}
                        alt={report.singleRecommendation.service.name}
                        className="aspect-[4/3] h-full w-full object-cover"
                      />
                    </div>

                    <div className="space-y-4 md:col-span-7">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="default">
                          {report.singleRecommendation.matchScore}%{' '}
                          {t('Best Single Match', 'Meilleur Choix Unique')}
                        </Badge>
                        <Badge variant="accent">
                          {t('Targets:', 'Cible :')}{' '}
                          {lang === 'fr'
                            ? report.singleRecommendation.targetConditionFr
                            : report.singleRecommendation.targetConditionEn}
                        </Badge>
                      </div>

                      <h3 className="font-serif text-2xl font-semibold text-foreground sm:text-3xl">
                        {report.singleRecommendation.service.name}
                      </h3>

                      <div className="grid grid-cols-3 gap-2 rounded-xl border border-border bg-secondary/40 p-3 text-xs">
                        <div>
                          <span className="text-muted-foreground">{t('Duration', 'Durée')}</span>
                          <p className="mt-0.5 flex items-center gap-1 font-semibold text-foreground">
                            <Clock className="h-3 w-3 text-primary" />
                            {report.singleRecommendation.service.duration}
                          </p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">{t('Downtime', 'Récupération')}</span>
                          <p className="mt-0.5 font-semibold text-foreground">
                            {report.singleRecommendation.service.downtime}
                          </p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">{t('Sessions', 'Séances')}</span>
                          <p className="mt-0.5 font-semibold text-foreground">
                            {report.singleRecommendation.service.recommendedSessions}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5 pt-1 sm:flex sm:flex-wrap">
                        <Button asChild size="sm" className="w-full sm:w-auto">
                          <Link to={`/book?service=${report.singleRecommendation.service.slug}`}>
                            <Calendar className="h-3.5 w-3.5 shrink-0" />
                            {t('Book Now', 'Réserver')}
                          </Link>
                        </Button>
                        <Button asChild variant="outline" size="sm" className="w-full sm:w-auto">
                          <Link to={`/services/${report.singleRecommendation.service.slug}`}>
                            {t('View Details', 'Voir Détails')}
                            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </section>

          {/* Face Condition Breakdown */}
          <section className="space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-foreground sm:text-3xl">
              {t('Skin Conditions', 'Conditions Cutanées')}
            </h2>

            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {report.conditions.map((condition) => {
                const badge = getSeverityBadge(condition.severity, t)
                return (
                  <Card key={condition.id}>
                    <CardContent className="space-y-3 p-4">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-serif text-lg font-semibold text-foreground">
                          {lang === 'fr' ? condition.labelFr : condition.labelEn}
                        </h3>
                        <span
                          className={cn(
                            'shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold',
                            badge.className,
                          )}
                        >
                          {badge.label}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-secondary">
                          <div
                            className="h-full rounded-full bg-primary transition-all duration-500"
                            style={{ width: `${condition.score}%` }}
                          />
                        </div>
                        <span className="shrink-0 text-xs font-semibold text-foreground">
                          {condition.score}/100
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </section>
        </div>
      )}
    </div>
  )
}
