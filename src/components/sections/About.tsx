import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { aboutPhoto } from '@/data/aboutPhoto'
import { revealUp } from '@/lib/motion'

/**
 * The portrait as part of the section's background.
 *
 * - Desktop: a tall column bleeding off the right edge of the screen. It dissolves
 *   to navy on its left and bottom edges, so the copy on the left never touches it.
 * - Mobile: a banner across the top that dissolves downward; the heading starts
 *   where the photo is already almost fully navy.
 * The masks live in index.css (`.about-photo`), the glow in `.about-photo-glow`.
 */
function AboutPhoto({ src }: { src: string }) {
  const imgRef = useRef<HTMLImageElement>(null)
  const [loaded, setLoaded] = useState(false)

  // Covers images that finished loading (e.g. from cache) before React attached onLoad.
  useEffect(() => {
    if (imgRef.current?.complete) setLoaded(true)
  }, [])

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0 h-[26rem] sm:h-[30rem]
        lg:inset-y-0 lg:left-auto lg:right-0 lg:h-auto lg:w-[54%]"
    >
      <div aria-hidden="true" className="about-photo-glow absolute inset-0" />
      <img
        ref={imgRef}
        src={src}
        alt={aboutPhoto.alt}
        loading="eager"
        decoding="async"
        fetchPriority="high"
        onLoad={() => setLoaded(true)}
        style={{ objectPosition: aboutPhoto.objectPosition }}
        className={`about-photo absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  )
}

export function About() {
  const photoSrc = aboutPhoto.src

  return (
    <section id="about" className="relative overflow-hidden bg-navy pb-28 text-white sm:pb-36">
      {/* Intro band: portrait in the background, copy in the foreground */}
      <div
        className={`relative ${
          photoSrc ? 'pt-[19rem] sm:pt-[22rem] lg:flex lg:min-h-[36rem] lg:items-center lg:pb-16 lg:pt-32 xl:min-h-[40rem]' : 'pt-20'
        }`}
      >
        {photoSrc && <AboutPhoto src={photoSrc} />}

        {/* w-full: as a flex item on desktop, container-page (mx-auto) would otherwise shrink to
            its content and center itself instead of spanning the container. */}
        <div className="container-page relative w-full">
          <motion.div
            variants={revealUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className={
              photoSrc
                ? 'mx-auto max-w-2xl text-center lg:mx-0 lg:max-w-[28rem] lg:text-left xl:max-w-[32rem]'
                : 'mx-auto max-w-2xl text-center'
            }
          >
            <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Olá, sou Rodrigo. Prazer em conhecê-lo!
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-white/75 sm:text-base">
              Minha formação acadêmica inclui bacharelado em Sistemas de Informação e curso
              técnico em Informática pelo IFCE, campus Cedro. Ao longo da minha trajetória
              educacional, participei ativamente de projetos de extensão interdisciplinares,
              do programa PIBIC Júnior e atuei como monitor voluntário. Essas experiências
              foram fundamentais para desenvolver minhas habilidades colaborativas e minha
              capacidade de trabalhar efetivamente em equipe.
            </p>
          </motion.div>
        </div>
      </div>

    </section>
  )
}
