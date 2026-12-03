import Image from 'next/image'
// import NavBar from '@/components/navbar';

export default function Home() {
	return <>
		<div className='box-container'>
			<div className="box">
				<h1>eduesquivel's website</h1>
				<Image
					src='/warenes.jpeg'
					width={400}
					height={500}
					alt='gatos'
					style={{margin: 'auto'}}
				/>
				<p>
					Hello! I'm a chilean Software Engineer with an interest in low-level
					systems programming and compilers.
				</p>
				<p>
					
				</p>
			</div>
		</div>
	</>;
}
