import { describe, expect, it } from 'vitest'
import {
  METERS_PER_SIMULATION_UNIT,
  RADAR_STATION_GEO,
} from '@/config/map'

describe('map configuration', () => {
  it('defines the radar station geographic coordinates', () => {
    expect(RADAR_STATION_GEO).toEqual({
      latitude: -22.2309,
      longitude: -45.9367,
    })
  })

  it('uses valid geographic coordinate ranges', () => {
    expect(RADAR_STATION_GEO.latitude).toBeGreaterThanOrEqual(-90)
    expect(RADAR_STATION_GEO.latitude).toBeLessThanOrEqual(90)
    expect(RADAR_STATION_GEO.longitude).toBeGreaterThanOrEqual(-180)
    expect(RADAR_STATION_GEO.longitude).toBeLessThanOrEqual(180)
  })

  it('defines a positive meter-to-simulation-unit scale', () => {
    expect(Number.isFinite(METERS_PER_SIMULATION_UNIT)).toBe(true)
    expect(METERS_PER_SIMULATION_UNIT).toBeGreaterThan(0)
  })
})
