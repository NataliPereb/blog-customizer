import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { Select } from 'src/ui/select';
import {
	fontFamilyOptions,
	backgroundColors,
	contentWidthArr,
	fontSizeOptions,
	defaultArticleState,
} from '../../constants/articleProps';

import styles from './ArticleParamsForm.module.scss';
import { useState, useRef, useEffect } from 'react';
import { RadioGroup } from 'src/ui/radio-group/RadioGroup';

interface ArticleParamsFormProps {
	currentState: typeof defaultArticleState;
	onApply: (newState: typeof defaultArticleState) => void;
}

export const ArticleParamsForm = ({
	currentState,
	onApply,
}: ArticleParamsFormProps) => {
	const [formState, setFormState] = useState(currentState);
	const [isOpen, setIsOpen] = useState(false);

	const sidebarRef = useRef<HTMLElement>(null);
	const arrowRef = useRef<HTMLDivElement>(null); // ← ЭТОЙ СТРОКИ НЕ ХВАТАЛО

	useEffect(() => {
		if (!isOpen) return;

		const handleClickOutside = (event: MouseEvent) => {
			const target = event.target as Node;

			console.log('Клик по:', target);
			console.log('Внутри сайдбара?', sidebarRef.current?.contains(target));

			const isClickOnArrow = arrowRef.current?.contains(target) || false;
			const isClickInsideSidebar =
				sidebarRef.current?.contains(target) || false;

			if (!isClickInsideSidebar && !isClickOnArrow) {
				setIsOpen(false);
			}
		};

		document.addEventListener('click', handleClickOutside);

		return () => {
			document.removeEventListener('click', handleClickOutside);
		};
	}, [isOpen]);

	const handleArrowClick = () => {
		setIsOpen(!isOpen);
	};

	const handleSubmit = (event: React.FormEvent) => {
		event.preventDefault();
		console.log('Отправляем в App:', JSON.stringify(formState, null, 2));
		onApply(formState);
	};

	const handleReset = () => {
		console.log('🔄 Сбрасываем к:', currentState);
		setFormState(currentState);
		onApply(currentState);
	};

	return (
		<>
			<div ref={arrowRef}>
				{' '}
				{}
				<ArrowButton isOpen={isOpen} onClick={handleArrowClick} />
			</div>
			<aside
				className={`${styles.container} ${isOpen ? styles.container_open : ''}`}
				ref={sidebarRef}>
				<form className={styles.form} onSubmit={handleSubmit}>
					<h2 className={styles.title}>ЗАДАЙТЕ ПАРАМЕТРЫ</h2>
					<Select
						options={fontFamilyOptions}
						selected={formState.fontFamilyOption}
						onChange={(option) =>
							setFormState({ ...formState, fontFamilyOption: option })
						}
						title='Шрифт'></Select>
					<RadioGroup
						name='fontSize'
						options={fontSizeOptions}
						selected={formState.fontSizeOption}
						onChange={(option) =>
							setFormState({ ...formState, fontSizeOption: option })
						}
						title='Размер шрифта'
					/>
					<Select
						options={backgroundColors}
						selected={formState.backgroundColor}
						onChange={(option) =>
							setFormState({ ...formState, backgroundColor: option })
						}
						title='Цвет фона'
					/>

					<Select
						options={contentWidthArr}
						selected={formState.contentWidth}
						onChange={(option) =>
							setFormState({ ...formState, contentWidth: option })
						}
						title='Ширина контента'
					/>
					<div className={styles.bottomContainer}>
						<Button
							title='Сбросить'
							htmlType='reset'
							type='clear'
							onClick={handleReset}
						/>
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
