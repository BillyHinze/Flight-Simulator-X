import { useEffect, useRef } from 'react'
import {
  Viewer,
  UrlTemplateImageryProvider,
  Cartesian3,
  Math as CesiumMath,
} from 'cesium'
import 'cesium/Build/Cesium/Widgets/widgets.css'

const KSFO = {
  lat: 37.6188056,
  lon: -122.3754167,
  height: 5000,
}

export function Globe() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const viewerRef = useRef<Viewer | null>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const viewer = new Viewer(containerRef.current, {
      imageryProvider: new UrlTemplateImageryProvider({
        url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
        credit: '© OpenStreetMap contributors',
      }),
      geocoder: false,
      timeline: false,
      animation: false,
      infoBox: false,
      selectionIndicator: false,
      navigationHelpButton: false,
      baseLayerPicker: false,
      sceneModePicker: false,
      fullscreenButton: false,
    })

    viewerRef.current = viewer

    viewer.scene.globe.depthTestAgainstTerrain = false
    viewer.clock.shouldAnimate = true

    viewer.camera.setView({
      destination: Cartesian3.fromDegrees(KSFO.lon, KSFO.lat, KSFO.height),
      orientation: {
        heading: CesiumMath.toRadians(110),
        pitch: CesiumMath.toRadians(-20),
        roll: 0,
      },
    })

    return () => {
      viewer.destroy()
      viewerRef.current = null
    }
  }, [])

  return <div ref={containerRef} className="globe-root" />
}

export default Globe

