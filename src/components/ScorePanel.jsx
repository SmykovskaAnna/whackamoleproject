import React from 'react'
import styles from './ScorePanel.module.css'
import ScoreDisplay from './ScoreDisplay'
import Timer from './Timer'
import Button from './Button'

/**
 * @module ScorePanel
 */

/**
 * Complex game HUD panel that combines the current score, remaining time,
 * a status message, and round-control actions.
 *
 * @param {object} props
 * @param {number} [props.score=0] - Current player score.
 * @param {number} [props.time=30] - Seconds remaining in the round.
 * @param {string} [props.status='Ready to play'] - Short status message shown to the player.
 * @param {function} [props.onReset] - Called when the player clicks "Reset round".
 * @param {boolean} [props.highlight=false] - Applies a highlight style (e.g. new high-score).
 * @returns {JSX.Element}
 *
 * @example
 * <ScorePanel score={12} time={5} status="Hurry up!" onReset={resetRound} highlight />
 */
export default function ScorePanel({
  score = 0,
  time = 30,
  status = 'Ready to play',
  onReset = () => {},
  highlight = false
}){
  return (
    <section className={`${styles.panel} ${highlight ? styles.highlight : ''}`}>
      <div className={styles.header}>
        <div>
          <div className={styles.label}>Score</div>
          <ScoreDisplay score={score} />
        </div>
        <div>
          <div className={styles.label}>Time left</div>
          <Timer time={time} />
        </div>
      </div>
      <div className={styles.status}>{status}</div>
      <div className={styles.actions}>
        <Button size="sm" variant="secondary" onClick={onReset}>
          Reset round
        </Button>
        <Button size="sm" variant="ghost">
          Share
        </Button>
      </div>
    </section>
  )
}
