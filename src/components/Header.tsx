import { ArrowLeft } from "lucide-react"
import { Button } from "./ui/button"

interface HeaderProps{
    onClick?: () => void
}

const Header = ({onClick}:HeaderProps) => {
    return(
    <div className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              {/* <h1 className="text-3xl font-bold titans-gradient bg-clip-text text-transparent">
                Titans Careers
              </h1> */}
              <p className="text-muted-foreground">Titans Training & Certification Platform</p>
            </div>
            {/* <Button 
              variant="outline"
              onClick={onClick}
              className="flex items-center space-x-2"
            >
              {process.env.NODE_ENV == 'development' ? 
              <><ArrowLeft className="h-4 w-4" />
              <span>Switch Role</span></> : 
              <span>Results</span>
              }
            </Button> */}
          </div>
        </div>
      </div>
    )
}

export default Header