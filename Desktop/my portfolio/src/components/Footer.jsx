export default function Footer() {
    return (
        <footer className="py-8 bg-dark border-t border-border">
            <div className="max-w-6xl mx-auto px-6 text-center">
                <p className="text-muted text-sm">
                    Designed & Built by <span className="text-electric font-semibold">Sakshi Pawar</span>
                </p>
                <p className="text-muted/60 text-xs mt-1">© {new Date().getFullYear()} All Rights Reserved</p>
            </div>
        </footer>
    )
}
