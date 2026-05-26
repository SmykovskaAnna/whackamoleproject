import React from 'react'
import styles from './Hole.module.css'
import Mole from './Mole'

/**
 * @module Hole
 */

/**
 * Represents a single hole on the game board.
 * Acts as a click target and hosts the {@link Mole} visual.
 *
 * @param {object} props
 * @param {number} props.index - Zero-based position index used for the aria-label.
 * @returns {JSX.Element}
 *
 * @example
 * <Hole index={4} />
 */
export default function Hole({ index }){
return (
<div className={styles.hole} role="button" aria-label={`hole-${index}`}>
{/* Mole is a placeholder; in real game it would appear/disappear */}
<Mole />
</div>
)
}