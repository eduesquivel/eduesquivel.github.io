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
					style={{margin: '0px auto 12px'}}
				/>
				<p>
				hello. i'm a software engineer based in chile, with an interest in systems
				programming. i care deeply about craft and find joy
				in doing high-quality, well-thought-out work.
				</p>
				<p>
				right now, i'm mostly interested in languages and compilers so i'm building a rust
				lexer in rust. 
				</p>
				<p>
				on my free time, i enjoy cycling, football, and strength training. i've also been
				thinking about getting into a martial art such as kickboxing or mma, but i haven't
				really found the time.
				</p>
				<p>
				you can check out my github profile <a href="https://github.com/eduesquivel">here</a>.
				</p>
				<p>
				contact me via <a href="mailto:eaesquivel@uc.cl">eaesquivel@uc.cl</a>.
				</p>
			</div>
		</div>
	</>;
}
