import { Ghost } from 'lucide-react';

export default function SecretExamplePage() {
    return (
        <main className="p-8">
            <h1 className="text-xl font-semibold">Secret Example Page</h1>
            <pre className="mt-4">
                {"This is a spooky secret example page you must be authenticated to view. (It's a protected Route by clerk middleware in proxy.ts)"}
            </pre>
            <div>
                <Ghost className="w-6 h-6" />
            </div>
        </main>
        
    )
}