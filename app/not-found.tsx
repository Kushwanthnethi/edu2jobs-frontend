import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Brain, Home } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-accent/10 flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-6">
        <Link href="/" className="flex items-center justify-center gap-2">
          <div className="size-10 rounded-lg bg-primary flex items-center justify-center">
            <Brain className="size-6 text-primary-foreground" />
          </div>
          <span className="text-2xl font-bold">Edu2Jobs</span>
        </Link>

        <Card className="glass border-primary/20">
          <CardHeader className="text-center">
            <div className="text-6xl font-bold text-primary mb-2">404</div>
            <CardTitle>Page Not Found</CardTitle>
            <CardDescription>The page you are looking for does not exist</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/">
              <Button className="w-full">
                <Home className="mr-2 size-4" />
                Back to Home
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
