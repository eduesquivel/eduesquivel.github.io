import Image from 'next/image'

export default function Home() {
	return (
		<div className='box-container'>
			<div className="box">
				<h1>welcome to my website!</h1>
				<Image
					src='/warenes.jpeg'
					width={400}
					height={500}
					alt='gatos'
					style={{margin: 'auto'}}
				/>
				<p>you can start by reading a bit about me, or take a look at the
				projects that i'm working on.</p>
			</div>
		</div>
	);
}
