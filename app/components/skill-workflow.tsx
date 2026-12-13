import type { ReactNode } from 'react';
import { slugify } from '../lib/slugify';
import styles from './skill-workflow.module.css';

export function SkillWorkflow({ children }: { children: ReactNode }) {
	return (
		<figure id='skill-workflow' className={styles.flow}>
			<figcaption>
				<span className={styles.legend}>
					<span className={styles.matt}>Matt Pocock</span>
					<span className={styles.lauren}>Lauren Tan</span>
				</span>
				<span className={styles.tip}>点击 Skill 回看对应小节</span>
			</figcaption>
			<ol>{children}</ol>
		</figure>
	);
}

interface PhaseProps {
	phase: string;
	title: string;
	question: string;
	children: ReactNode;
}

export function SkillPhase({ phase, title, question, children }: PhaseProps) {
	return (
		<li className={styles.phase}>
			<div className={styles.art} aria-hidden='true' />
			<header>
				<span className={styles.number}>{phase}</span>
				<strong>{title}</strong>
				<span className={styles.question}>{question}</span>
			</header>
			<ul>{children}</ul>
		</li>
	);
}

interface StepProps {
	author: 'matt' | 'lauren';
	section: string;
	children: ReactNode;
}

export function SkillStep({ author, section, children }: StepProps) {
	const name = section.split(' ')[0];
	const target = slugify(section);
	return (
		<li>
			<a className={styles[author]} href={`#${target}`}>
				<span className={styles.command}>
					<span className='sr-only'>
						{author === 'matt' ? 'Matt Pocock' : 'Lauren Tan'}{' '}
					</span>
					/{name}
				</span>
				<span className={styles.action}>{children}</span>
			</a>
		</li>
	);
}
