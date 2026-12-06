import { Fragment } from "react"

const BUTTON_GRID = [
  { name: "B1", net: "RESET", col: 0, row: 0 },
  { name: "B6", net: "BTN_UP", col: 1, row: 0 },
  { name: "B2", net: "BTN_LOCK", col: 2, row: 0 },
  { name: "B5", net: "BTN_LEFT", col: 0, row: 1 },
  { name: "B7", net: "BTN_SEL", col: 1, row: 1 },
  { name: "B9", net: "BTN_RIGHT", col: 2, row: 1 },
  { name: "B3", net: "BTN_PREV", col: 0, row: 2 },
  { name: "B8", net: "BTN_DOWN", col: 1, row: 2 },
  { name: "B4", net: "BTN_NEXT", col: 2, row: 2 },
] as const

const COL_SPACING = 3.8
const ROW_SPACING = 2.4

export default () => (
  <board width="10mm" height="10mm">
    {BUTTON_GRID.map(({ name, net, col, row }) => {
      const x = (col - 1) * COL_SPACING
      const y = (1 - row) * ROW_SPACING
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
