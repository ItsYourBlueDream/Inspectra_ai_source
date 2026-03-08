import Editor from "@monaco-editor/react";

interface CodeEditorProps {
    code: string;
    language: string;
    onChange: (value: string | undefined) => void;
}

export const CodeEditor = ({ code, language, onChange }: CodeEditorProps) => {
    return (
        <div className="h-full w-full rounded-md overflow-hidden bg-[#111827]">
            <Editor
                height="100%"
                language={language}
                theme="vs-dark"
                value={code}
                onChange={onChange}
                options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    wordWrap: "on",
                    lineNumbers: "on",
                    scrollBeyondLastLine: false,
                    padding: { top: 16, bottom: 16 },
                    fontFamily: "'JetBrains Mono', 'Menlo', 'Monaco', 'Courier New', monospace",
                }}
            />
        </div>
    );
};
