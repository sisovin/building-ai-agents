
function PageLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="w-full min-h-screen flex flex-col">
            <div className="flex-1">
                {children}
            </div>
        </div>
    );
}

export default PageLayout;