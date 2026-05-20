import styles from '@/components/navbar.module.css'

export default function NavBar() {
	return (
		<nav className={styles.navbar}>
			<a href='/projects' className={styles.text}>projects</a>
			<a href='/' className={styles.text}>eduesquivel</a>
			<a href='/about' className={styles.text}>about me</a>
		</nav>
	);
}
