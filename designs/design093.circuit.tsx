import { Fragment } from "react"

const LED_GRID = [
  { idx: 1, col: 0, row: 0 },
  { idx: 2, col: 1, row: 0 },
  { idx: 3, col: 2, row: 0 },
  { idx: 4, col: 0, row: 1 },
  { idx: 5, col: 1, row: 1 },
  { idx: 6, col: 2, row: 1 },
] as const

const COL_SPACING = 4.6
const ROW_SPACING = 2.6

export default () => (
  <board width="10mm" height="10mm">
    {LED_GRID.map(({ idx, col, row }) => {
      const x = (col - 1) * COL_SPACING
      const y = (0.5 - row) * ROW_SPACING
      const rName = `R${idx}`
      const dName = `D${idx}`
      return (
        <Fragment key={idx}>
          <resistor
            name={rName}
            resistance="330"
            schX={x - 0.8}
            schY={y}
            connections={{ pin2: `${dName}.pin1` }}
          />
          <led name={dName} color="red" schX={x + 0.8} schY={y} />
          <netlabel
            net={`LED_${idx}`}
            anchorSide="right"
            connection={`${rName}.pin1`}
            schX={x - 1.8}
            schY={y}
          />
          <netlabel
            net="GND"
            anchorSide="top"
            connection={`${dName}.pin2`}
            schX={x + 1.7}
            schY={y - 0.6}
          />
        </Fragment>
      )
    })}
  </board>
)
