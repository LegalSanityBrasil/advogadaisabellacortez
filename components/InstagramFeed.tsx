"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Instagram, ArrowUpRight } from "lucide-react";
import posts from "@/lib/instagram-posts.json";

export default function InstagramFeed() {
  return (
    <section id="instagram" className="py-24 md:py-32 bg-paper">
      <div className="container-xl">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <p className="eyebrow text-gold-dim mb-4">No Instagram</p>
            <h2 className="font-display text-4xl md:text-5xl text-navy-900 leading-tight">
              Conteúdo jurídico <span className="italic">toda semana</span>
            </h2>
            <p className="text-ink/65 mt-4 leading-relaxed">
              Aposentadorias, benefícios do INSS e direitos trabalhistas
              explicados em linguagem simples.
            </p>
          </div>
          <a
            href="https://instagram.com/advogadaisabellacortez"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-navy-900 text-white text-sm font-medium px-6 py-3.5 hover:bg-navy-800 hover:-translate-y-0.5 transition-all"
          >
            <Instagram size={17} className="text-gold" />
            @advogadaisabellacortez
          </a>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {posts.map((post, i) => (
            <motion.a
              key={post.url}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}
              className="group relative rounded-2xl overflow-hidden bg-navy-950 ring-1 ring-navy-900/10 hover:ring-gold/60 hover:shadow-card hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-[4/5]">
                <Image
                  src={post.image}
                  alt={post.caption}
                  fill
                  sizes="(min-width: 1024px) 360px, 45vw"
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/10 to-transparent" />
                <span className="absolute top-3 right-3 glass rounded-full p-2 text-gold-light opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight size={15} />
                </span>
                <p className="absolute bottom-0 inset-x-0 p-4 text-white text-sm leading-snug line-clamp-2">
                  {post.caption}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
