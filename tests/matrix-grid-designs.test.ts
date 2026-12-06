import { expect, test } from "bun:test"
import { promises as fs } from "node:fs"
import { join } from "node:path"
import { convertCircuitJsonToBpc } from "circuit-json-to-bpc"
import { Circuit } from "tscircuit"

const MATRIX_DESIGNS = [
  { name: "design091", minCols: 3, minRows: 3, minComponents: 9 },
  { name: "design092", minCols: 2, minRows: 2, minComponents: 4 },
  { name: "design093", minCols: 3, minRows: 2, minComponents: 12 },
]

function getBbox(component: any) {
  return {
    left: component.center.x - component.size.width / 2,
    right: component.center.x + component.size.width / 2,
    top: component.center.y + component.size.height / 2,
    bottom: component.center.y - component.size.height / 2,
  }
}

function boxesOverlap(
  a: ReturnType<typeof getBbox>,
  b: ReturnType<typeof getBbox>,
): boolean {
  return !(
    a.right <= b.left ||
    a.left >= b.right ||
    a.top <= b.bottom ||
    a.bottom >= b.top
  )
}

test("corpus includes non-overlapping matrix/grid layout examples", async () => {
  const designsDir = join(import.meta.dir, "..", "designs")

  for (const spec of MATRIX_DESIGNS) {
    const filePath = join(designsDir, `${spec.name}.circuit.tsx`)
    const snapPath = join(
      designsDir,
      "__snapshots__",
      `${spec.name}.circuit-schematic.snap.svg`,
    )

    expect(
      await fs
        .stat(filePath)
        .then(() => true)
        .catch(() => false),
    ).toBe(true)
    expect(
      await fs
        .stat(snapPath)
        .then(() => true)
        .catch(() => false),
    ).toBe(true)

    const mod = await import(filePath)
    const circuit = new Circuit()
    circuit.add(mod.default())
    await circuit.renderUntilSettled()
    const cj = circuit.getCircuitJson()

    const components = cj.filter((e: any) => e.type === "schematic_component")
    expect(components.length).toBeGreaterThanOrEqual(spec.minComponents)

    const distinctXs = new Set(
      components.map((c: any) => Math.round(c.center.x * 10) / 10),
    )
    const distinctYs = new Set(
      components.map((c: any) => Math.round(c.center.y * 10) / 10),
    )
    expect(distinctXs.size).toBeGreaterThanOrEqual(spec.minCols)
    expect(distinctYs.size).toBeGreaterThanOrEqual(spec.minRows)

    for (let i = 0; i < components.length; i++) {
      const bboxA = getBbox(components[i])
      for (let j = i + 1; j < components.length; j++) {
        expect(boxesOverlap(bboxA, getBbox(components[j]))).toBe(false)
      }
    }

    const bpc = convertCircuitJsonToBpc(cj as any)
    expect(bpc.boxes.length).toBeGreaterThanOrEqual(spec.minComponents)
    expect(bpc.pins.length).toBeGreaterThan(0)
  }
})
