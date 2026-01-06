import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, Brain, Target, TrendingUp, Sparkles } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-accent/10">
      {/* Navbar */}
      <nav className="border-b border-border/50 backdrop-blur-lg bg-background/80 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="size-8 rounded-lg bg-primary flex items-center justify-center">
              <Brain className="size-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">Edu2Jobs</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/auth">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/auth">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium">
            <Sparkles className="size-4" />
            <span>AI-Powered Career Intelligence</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-balance">
            Transform Your <span className="text-primary">Education</span> Into Career Success
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Get personalized job role recommendations powered by machine learning. Input your education profile and
            discover the perfect career path tailored to your skills.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/auth">
              <Button size="lg" className="text-lg px-8">
                Start Predicting
                <ArrowRight className="ml-2 size-5" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <Card className="p-6 glass border-primary/20">
            <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Brain className="size-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">AI-Powered Predictions</h3>
            <p className="text-muted-foreground">
              Advanced machine learning models analyze your education background to predict the best job roles for you.
            </p>
          </Card>

          <Card className="p-6 glass border-accent/20">
            <div className="size-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
              <Target className="size-6 text-accent" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Precision Matching</h3>
            <p className="text-muted-foreground">
              Get confidence scores for each role recommendation to help you make informed career decisions.
            </p>
          </Card>

          <Card className="p-6 glass border-chart-2/20">
            <div className="size-12 rounded-lg bg-chart-2/10 flex items-center justify-center mb-4">
              <TrendingUp className="size-6 text-chart-2" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Career Analytics</h3>
            <p className="text-muted-foreground">
              Track your predictions over time with detailed analytics and visualizations of your career options.
            </p>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="max-w-4xl mx-auto p-12 text-center glass border-primary/30">
          <h2 className="text-4xl font-bold mb-4">Ready to discover your career path?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of students who have found their perfect job match
          </p>
          <Link href="/auth">
            <Button size="lg" className="text-lg px-8">
              Get Started Free
              <ArrowRight className="ml-2 size-5" />
            </Button>
          </Link>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 backdrop-blur-lg bg-background/80 mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="size-6 rounded bg-primary flex items-center justify-center">
                <Brain className="size-4 text-primary-foreground" />
              </div>
              <span className="font-semibold">Edu2Jobs</span>
            </div>
            <p className="text-sm text-muted-foreground">© 2025 Edu2Jobs. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
