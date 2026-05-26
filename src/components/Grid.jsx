import React from 'react'
import styles from './Grid.module.css'
import Hole from './Hole'

/**
 * @module Grid
 */

/**
 * Renders a CSS-grid layout of {@link Hole} cells.
 *
 * @param {object} props
 * @param {number} [props.rows=3] - Number of rows in the grid.
 * @param {number} [props.cols=3] - Number of columns in the grid.
 * @returns {JSX.Element}
 *
 * @example
 * <Grid rows={3} cols={3} />
 */
export default function Grid({ rows = 3, cols = 3 }){
const total = rows * cols
const holes = Array.from({length: total}, (_,i)=> i)

return (
<div className={styles.grid} style={{gridTemplateColumns: `repeat(${cols}, 1fr)`}}>
{holes.map(i => (
<Hole key={i} index={i} />
))}
</div>
)
}