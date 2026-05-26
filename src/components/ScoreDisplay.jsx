import React from 'react'
import styles from './ScoreDisplay.module.css'

/**
 * @module ScoreDisplay
 */

/**
 * Renders the player's current score as a styled card.
 *
 * @param {object} props
 * @param {number} [props.score=0] - Score value to display.
 * @returns {JSX.Element}
 *
 * @example
 * <ScoreDisplay score={42} />
 */
export default function ScoreDisplay({ score = 0 }){
return (
<div className={styles.scoreCard}>
<div className={styles.label}>Score</div>
<div className={styles.value}>{score}</div>
</div>
)
}