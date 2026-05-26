import React from 'react'
import styles from './Timer.module.css'

/**
 * @module Timer
 */

/**
 * Displays the number of seconds remaining in the current round.
 *
 * @param {object} props
 * @param {number} [props.time=30] - Seconds left to display.
 * @returns {JSX.Element}
 *
 * @example
 * <Timer time={15} />
 */
export default function Timer({ time = 30 }){
return (
<div className={styles.timer}>
<div className={styles.label}>Time</div>
<div className={styles.value}>{time}s</div>
</div>
)
}