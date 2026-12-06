import { Fragment } from "react"

const BUTTON_GRID = [
  { name: "B1", net: "BTN_UP", col: 0, row: 0 },
  { name: "B2", net: "BTN_DOWN", col: 1, row: 0 },
  { name: "B3", net: "BTN_LEFT", col: 0, row: 1 },
  { name: "B4", net: "BTN_RIGHT", col: 1, row: 1 },
] as const

const COL_SPACING = 3.8
const ROW_SPACING = 2.4

export default () => (
  <board width="10mm" height="10mm">
    {BUTTON_GRID.map(({ name, net, col, row }) => {
      const x = (col - 0.5) * COL_SPACING
      const y = (0.5 - row) * ROW_SPACING
      return (
        <Fragment key={name}>
          <pushbutton name={name} schX={x} schY={y} />
          <netlabel
            net={net}
            anchorSide="right"
            connection={`${name}.pin1`}
            schX={x - 1.1}
            schY={y}
          />
          <netlabel
            net="GND"
            anchorSide="top"
            connection={`${name}.pin2`}
            schX={x + 1.0}
            schY={y - 0.6}
          />
        </Fragment>
      )
    })}
  </board>
)
