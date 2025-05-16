// Error Page
export default function ErrorPage() {
    return( // This component is displayed when an error occurs or a page is not found
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-gray-800">
            <h3 className="text-2xl font-bold mb-4">Error. Page not found!</h3>
            <p className="text-lg">Please contact the administrator for more information.</p>
        </div>
    )
}