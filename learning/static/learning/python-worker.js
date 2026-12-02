
const pyodideReady = import(
    "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/pyodide.mjs"
).then(({ loadPyodide }) => loadPyodide());

self.onmessage = async (event) => {
    const code = event.data.code;
    const output = [];

    try {
        const pyodide = await pyodideReady;

        // Capture Python print() output.
        pyodide.setStdout({
            batched: (text) => output.push(text)
        });

        pyodide.setStderr({
            batched: (text) => output.push(text)
        });

        // Load supported libraries such as NumPy.
        await pyodide.loadPackagesFromImports(code);

        // Execute the student's Python code.
        const result = await pyodide.runPythonAsync(code);

        if (result !== undefined && result !== null) {
            output.push(String(result));
        }

        result?.destroy?.();

        self.postMessage({
            output: output.join("\n") || "Code executed successfully."
        });

    } catch (error) {
        self.postMessage({
            output: [
                ...output,
                String(error)
            ].join("\n")
        });
    }
};
