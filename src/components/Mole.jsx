import React from 'react'
import styles from './Mole.module.css'

/**
 * @module Mole
 */

/**
 * Pure visual representation of a mole character inside a hole.
 * Contains no game logic — visibility is controlled by the parent {@link Hole}.
 *
 * @returns {JSX.Element}
 *
 * @example
 * // Rendered by Hole when the mole is active.
 * <Mole />
 */
export default function Mole(){
return (
<div className={styles.mole}>
<div className={styles.head}></div>
</div>
)
}