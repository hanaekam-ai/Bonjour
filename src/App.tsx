/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Quote, BookOpen, User, Scale, EyeOff } from "lucide-react";
import type { ReactNode } from "react";

const Section = ({ title, children, icon: Icon, delay = 0 }: { title: string, children: ReactNode, icon: any, delay?: number }) => (
  <motion.section 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay }}
    className="mb-16 border-l border-neutral-800 pl-8 ml-4 relative"
  >
    <div className="absolute -left-[13px] top-0 bg-white p-1 border border-neutral-800 rounded-full">
      <Icon size={16} className="text-neutral-900" />
    </div>
    <h2 className="text-xs uppercase tracking-[0.2em] font-medium text-neutral-500 mb-6">{title}</h2>
    <div className="prose prose-neutral max-w-none">
      {children}
    </div>
  </motion.section>
);

export default function App() {
  return (
    <div className="min-h-screen bg-white text-neutral-900 font-sans selection:bg-neutral-900 selection:text-white pb-32">
      {/* Decorative Grid */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <header className="pt-24 pb-12 px-6 max-w-4xl mx-auto border-b border-neutral-100 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-neutral-400 mb-4">Problématique de l'oral</p>
          <h1 className="text-4xl md:text-6xl font-serif leading-[1.1] text-neutral-950 mb-8">
            Faut-il forcément montrer ses émotions pour être considéré comme humain ?
          </h1>
          <div className="flex items-center gap-4 text-sm text-neutral-500">
            <span className="font-medium text-neutral-800 italic">Référence :</span>
            <span>L’Étranger d'Albert Camus</span>
            <span className="w-1 h-1 bg-neutral-300 rounded-full" />
            <span>Philosophie de l'Absurde</span>
          </div>
        </motion.div>
      </header>

      <main className="px-6 max-w-4xl mx-auto">
        <Section title="Introduction" icon={Quote} delay={0.2}>
          <p className="text-xl font-serif leading-relaxed text-neutral-800">
            Dans notre société, l'expression des émotions est souvent perçue comme la preuve de notre humanité. Pleurer lors d'un enterrement, sourire face à la joie : ces gestes sont des conventions sociales codifiées. Mais que se passe-t-il lorsque quelqu'un refuse — ou ne ressent pas le besoin — de se conformer à cette théâtralité émotionnelle ?
          </p>
        </Section>

        <Section title="Le portrait de Meursault" icon={User} delay={0.4}>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="mb-4">
                Meursault, le protagoniste de <span className="italic">L'Étranger</span>, est un personnage qui vit au présent, de sensations physiques plutôt que de sentiments abstraits.
              </p>
              <ul className="space-y-4 text-sm text-neutral-600">
                <li className="flex gap-3">
                  <span className="font-mono text-neutral-300">01.</span>
                  <span><strong>L'indifférence apparente :</strong> Il ne pleure pas à l'enterrement de sa mère. Pas par méchanceté, mais parce que son état physique (chaleur, fatigue) prime sur le deuil attendu.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-neutral-300">02.</span>
                  <span><strong>Le refus du mensonge :</strong> Pour Meursault, dire qu'il est triste alors qu'il est juste fatigué serait mentir. Il refuse de "jouer le jeu" social.</span>
                </li>
              </ul>
            </div>
            <div className="bg-neutral-50 p-8 border border-neutral-100 rounded-sm italic text-neutral-700 font-serif leading-relaxed shadow-sm">
              "Aujourd'hui, maman est morte. Ou peut-être hier, je ne sais pas."
              <footer className="mt-4 text-xs uppercase tracking-widest text-neutral-400">— Incipit célèbre</footer>
            </div>
          </div>
        </Section>

        <Section title="La Philosophie de l'Absurde" icon={BookOpen} delay={0.6}>
          <p className="mb-6">
            L'absurde naît de la confrontation entre l'appel humain à la cohérence et le silence déraisonnable du monde.
          </p>
          <div className="border-t border-neutral-100 pt-6">
            <h3 className="text-lg font-serif mb-4 italic">L'homme révolté contre les conventions</h3>
            <p className="text-neutral-600 leading-relaxed">
              Pour Camus, Meursault est un "homme condamné parce qu'il ne joue pas le jeu". Il est une menace pour la société non pas parce qu'il a tué un homme, mais parce qu'il ne respecte pas les règles morales et sentimentales. Il est "étranger" au système de valeurs établi.
            </p>
          </div>
        </Section>

        <Section title="Le Procès de l'Émotion" icon={Scale} delay={0.8}>
          <p className="mb-8">
            La deuxième partie du roman montre que Meursault est jugé davantage sur son absence de larmes que sur son crime.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-6 border border-neutral-800 bg-neutral-900 text-white">
              <h4 className="text-xs uppercase tracking-widest mb-4 opacity-50">Ce que la société attend</h4>
              <p className="text-sm italic">"Un fils qui ne pleure pas sa mère est un monstre moral."</p>
            </div>
            <div className="p-6 border border-neutral-100">
              <h4 className="text-xs uppercase tracking-widest mb-4 text-neutral-500">La réalité de Meursault</h4>
              <p className="text-sm italic">"J'avais un désir naturel, mais mes besoins physiques dérangeaient souvent mes sentiments."</p>
            </div>
          </div>
        </Section>

        <Section title="Conclusion pour l'oral" icon={EyeOff} delay={1}>
          <div className="space-y-6">
            <p className="text-lg font-serif text-neutral-800 italic">
              "Faut-il montrer ses émotions ?"
            </p>
            <p className="leading-relaxed text-neutral-600">
              Socialement, oui. La société demande une performance de l'humanité (le deuil, le remords). Mais philosophiquement, Meursault nous montre une humanité plus brute, plus authentique, débarrassée du vernis des conventions. 
              <strong> Être humain, c'est peut-être aussi avoir le courage de ne pas simuler.</strong>
            </p>
            <div className="pt-8">
              <button className="px-8 py-3 bg-neutral-950 text-white text-xs uppercase tracking-[0.2em] hover:bg-neutral-800 transition-colors">
                Structure de l'exposé
              </button>
            </div>
          </div>
        </Section>
      </main>

      <footer className="mt-32 border-t border-neutral-100 py-12 px-6">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-xs uppercase tracking-widest text-neutral-400">
            Oral de français / Philosophie • 2026
          </div>
          <div className="flex gap-8 text-[10px] uppercase tracking-[0.2em] text-neutral-500 font-medium">
            <a href="#" className="hover:text-black">L'Étranger</a>
            <a href="#" className="hover:text-black">Camus</a>
            <a href="#" className="hover:text-black">L'Absurde</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
