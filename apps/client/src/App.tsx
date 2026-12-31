import { motion } from 'framer-motion';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { ThemeToggle } from '@/components/common/theme-toggle';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';

const foundationItems = [
    'Accessible component primitives',
    'Persistent dark and light themes',
    'Responsive Tailwind foundation',
];

const App = () => {
    return (
        <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
            <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[38rem] bg-[radial-gradient(circle_at_50%_0%,color-mix(in_srgb,var(--primary)_28%,transparent),transparent_62%)]"
                aria-hidden="true"
            />
            <div
                className="pointer-events-none absolute -right-24 top-40 size-72 rounded-full bg-accent/10 blur-3xl"
                aria-hidden="true"
            />

            <header className="relative z-10 border-b border-border/60">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <a href="/" className="flex items-center gap-2 font-semibold tracking-tight">
                        <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
                            <Check className="size-4" aria-hidden="true" />
                        </span>
                        TaskFlow
                    </a>
                    <ThemeToggle />
                </div>
            </header>

            <section className="relative z-10 mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-36">
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, ease: 'easeOut' }}
                >
                    <Badge variant="secondary" className="border border-primary/25 bg-primary/10 text-foreground">
                        <Sparkles className="size-3.5" aria-hidden="true" />
                        Design system foundation
                    </Badge>
                    <h1 className="mt-6 max-w-3xl text-5xl font-semibold leading-[0.95] tracking-[-0.045em] sm:text-7xl">
                        Focused work deserves a refined foundation.
                    </h1>
                    <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
                        TaskFlow brings a cohesive visual language, accessible components, and a responsive theme system
                        to every future workflow.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button size="lg" className="gap-2">
                                    Explore the foundation
                                    <ArrowRight className="size-4" aria-hidden="true" />
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="border-border/70 bg-card/95 backdrop-blur-xl">
                                <DialogHeader>
                                    <DialogTitle>TaskFlow foundation</DialogTitle>
                                    <DialogDescription>
                                        The design system is ready for the application workflows coming in later phases.
                                    </DialogDescription>
                                </DialogHeader>
                                <Separator />
                                <ul className="space-y-3 text-sm text-muted-foreground">
                                    {foundationItems.map((item) => (
                                        <li key={item} className="flex items-center gap-3">
                                            <Check className="size-4 text-accent" aria-hidden="true" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </DialogContent>
                        </Dialog>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.12, ease: 'easeOut' }}
                    className="flex items-center"
                >
                    <Card className="w-full border-white/10 bg-card/70 py-0 shadow-2xl shadow-black/20 backdrop-blur-xl">
                        <CardHeader className="border-b border-border/60 py-5">
                            <div className="flex items-center justify-between gap-4">
                                <CardTitle className="text-base">TaskFlow system</CardTitle>
                                <Badge variant="outline" className="border-accent/40 text-accent">
                                    Foundation
                                </Badge>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-5 p-6">
                            <div>
                                <p className="text-sm text-muted-foreground">Visual identity</p>
                                <p className="mt-1 text-2xl font-medium">Dusty purple &amp; soft gold</p>
                            </div>
                            <Separator />
                            <div className="grid grid-cols-3 gap-3" aria-label="Design palette">
                                {[
                                    ['Dusty Purple', 'bg-[#9B8AAE]'],
                                    ['Charcoal', 'bg-[#242329]'],
                                    ['Gold', 'bg-[#D4AF70]'],
                                ].map(([name, color]) => (
                                    <div key={name}>
                                        <div className={`h-14 rounded-lg border border-white/10 ${color}`} />
                                        <p className="mt-2 text-xs text-muted-foreground">{name}</p>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </section>
        </main>
    );
};

export default App;
