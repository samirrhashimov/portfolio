import React from 'react'
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa'
import { useTranslation } from 'react-i18next';

const Contact = () => {
    const { t } = useTranslation();
    const contactLinks = [
        { label: 'LinkedIn', value: '@samirrhashimov', href: 'https://www.linkedin.com/in/samirrhashimov/', icon: FaLinkedin, previewClass: 'bg-[#0a66c2]' },
        { label: t('contact.emailLabel'), value: 'samirrhashimov@proton.me', href: 'mailto:samirrhashimov@proton.me', icon: FaEnvelope, previewClass: 'bg-[#6b7280]' },
        { label: 'GitHub', value: '@samirrhashimov', href: 'https://github.com/samirrhashimov', icon: FaGithub, previewClass: 'bg-[#24292f]' },
    ]

    return (
        <div>
            <h1 className='font-[Inter] text-[1.3rem] my-[10px] text-text font-bold'>{t('contact.title')}</h1>
            <div className='grid grid-cols-3 gap-[14px] mt-[20px] mb-[50px] max-md:grid-cols-2 max-sm:grid-cols-1'>
                {contactLinks.map(link => {
                    const Icon = link.icon
                    const isEmail = link.href.startsWith('mailto:')
                    return (
                        <a key={link.label} href={link.href} target={isEmail ? undefined : '_blank'} rel={isEmail ? undefined : 'noreferrer'} className={`block min-h-[150px] overflow-hidden border border-card-border bg-card rounded-xl no-underline text-text transition-colors duration-200 hover:border-border-hover ${link.previewClass ? '' : 'p-[16px]'}`}>
                            {link.previewClass && (
                                <div className={`flex h-[120px] items-center justify-center text-white ${link.previewClass}`}>
                                    <Icon className='text-[3rem]' aria-hidden='true' />
                                </div>
                            )}
                            <div className={link.previewClass ? 'p-[16px]' : ''}>
                                <p className='font-[Inter] text-[1rem] font-bold mb-[4px]'>{link.label}</p>
                                <p className='font-[Inter] text-[0.85rem] text-secondary break-words'>{link.value}</p>
                            </div>
                        </a>
                    )
                })}
            </div>
        </div>
    )
}

export default Contact
