import {
	FaGithub,
	FaInstagram,
	FaLinkedinIn,
	FaXTwitter,
	FaEnvelope,
} from 'react-icons/fa6'
import { SiBuymeacoffee, SiSubstack } from 'react-icons/si'
import { FiGlobe, FiArrowUpRight } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'

const links = [
	{ label: 'Portfolio', href: '/', icon: FiGlobe, previewClass: 'bg-[#008299]' },
	{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/samirrhashimov/', icon: FaLinkedinIn, previewClass: 'bg-[#0a66c2]' },
	{ label: 'Email', href: 'mailto:samirrhashimov@proton.me', icon: FaEnvelope, previewClass: 'bg-[#6b7280]' },
	{ label: 'GitHub', href: 'https://github.com/samirrhashimov', icon: FaGithub, previewClass: 'bg-[#24292f]' },
	{ label: 'Instagram', href: 'https://www.instagram.com/samirrhashimov/', icon: FaInstagram, previewClass: 'bg-gradient-to-br from-[#833ab4] via-[#fd1d1d] to-[#fcb045]' },
	{ label: 'X', href: 'https://x.com/samirrhashimov', icon: FaXTwitter, previewClass: 'bg-black' },
	{ label: 'Substack', href: 'https://samirrhashimov.substack.com/', icon: SiSubstack, previewClass: 'bg-[#ff6719]' },
	{ label: 'Buy Me a Coffee', href: 'https://buymeacoffee.com/samirrhashimov', icon: SiBuymeacoffee, previewClass: 'bg-[#ffdd00]', previewTextClass: 'text-[#111827]' },
]

const Links = () => {
	const { t } = useTranslation()
	return (
	<main className='mx-auto min-h-[calc(100vh-65px)] max-w-[1200px] px-5 py-8 sm:px-8 md:px-12 md:py-10 font-[Inter]'>
		<div className='mx-auto w-full max-w-[680px]'>
			<div className='mb-7 border-b border-border pb-5 text-center'>
				<h1 className='text-[1.8rem] font-bold text-text'>Samir Hashimov</h1>
				<p className='mt-1 text-sm text-secondary'>{t('about.role')}</p>
			</div>

			<div className='flex flex-col items-center gap-3'>
				{links.map(({ label, href, icon: Icon, previewClass, previewTextClass }) => {
					const isInternal = href.startsWith('/')
					const isEmail = href.startsWith('mailto:')

					return (
						<a
							key={label}
							href={href}
							target={isInternal || isEmail ? undefined : '_blank'}
							rel={isInternal || isEmail ? undefined : 'noreferrer'}
							className={`group w-full max-w-[620px] rounded-xl border border-card-border bg-card text-text transition-colors duration-200 hover:border-border-hover hover:bg-hover-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${previewClass ? 'overflow-hidden' : 'flex min-h-14 items-center gap-3 px-4 py-3'}`}
						>
							{previewClass && (
								<div className={`flex h-[120px] items-center justify-center ${previewTextClass || 'text-white'} ${previewClass}`}>
									<Icon className='text-[3rem]' aria-hidden='true' />
								</div>
							)}
							<div className={`flex items-center gap-3 ${previewClass ? 'px-4 py-3' : ''}`}>
								{!previewClass && (
									<span className='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-card-border text-xl'>
										<Icon aria-hidden='true' />
									</span>
								)}
								<span className='flex-1 text-[0.95rem] font-semibold'>{label}</span>
								<FiArrowUpRight className='text-secondary transition-colors duration-200 group-hover:text-text' aria-hidden='true' />
							</div>
						</a>
					)
				})}
			</div>
		</div>
	</main>
	)
}

export default Links
