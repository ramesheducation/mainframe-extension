import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
    console.log('Mainframe Documentation Assistant is now active!');

    // Create the chat participant
    const handler: vscode.ChatRequestHandler = async (request: vscode.ChatRequest, context: vscode.ChatContext, stream: vscode.ChatResponseStream, token: vscode.CancellationToken) => {
        // Show command buttons at the start of chat
        stream.button({
            command: 'mainframe-documentation-assistant.documentation',
            title: 'Documentation'
        });
        stream.button({
            command: 'mainframe-documentation-assistant.unitTesting',
            title: 'Unit Testing'
        });
        stream.button({
            command: 'mainframe-documentation-assistant.mermaidSyntax',
            title: 'Mermaid Syntax'
        });
        stream.button({
            command: 'mainframe-documentation-assistant.codeConversion',
            title: 'Code Conversion'
        });
        stream.button({
            command: 'mainframe-documentation-assistant.custom',
            title: 'Custom'
        });

        // Handle different commands
        if (request.command) {
            switch (request.command) {
                case 'mainframe-documentation-assistant.documentation':
                    await handleDocumentation(stream, request.prompt);
                    break;
                case 'mainframe-documentation-assistant.unitTesting':
                    await handleUnitTesting(stream, request.prompt);
                    break;
                case 'mainframe-documentation-assistant.mermaidSyntax':
                    await handleMermaidSyntax(stream, request.prompt);
                    break;
                case 'mainframe-documentation-assistant.codeConversion':
                    await handleCodeConversion(stream, request.prompt);
                    break;
                case 'mainframe-documentation-assistant.custom':
                    await handleCustomCommand(stream, request.prompt);
                    break;
            }
        } else {
            // Handle general chat
            stream.markdown('Hello! I\'m your Mainframe Documentation Assistant. Please select a command or ask me a question.');
        }
    };

    // Register the chat participant
    const participant = vscode.chat.createChatParticipant('mainframe-documentation-assistant.bot', handler);
    participant.iconPath = vscode.Uri.joinPath(context.extensionUri, 'media', 'icon.png');
    context.subscriptions.push(participant);

    // Register command handlers
    context.subscriptions.push(
        vscode.commands.registerCommand('mainframe-documentation-assistant.documentation', () => {
            vscode.commands.executeCommand('workbench.action.chat.open', 'mainframe-documentation-assistant.bot');
        })
    );
}

async function handleDocumentation(stream: vscode.ChatResponseStream, prompt?: string) {
    stream.markdown('📚 Documentation Assistant\n\nI can help you with:\n- Creating documentation templates\n- Generating documentation from code\n- Managing documentation structure');
}

async function handleUnitTesting(stream: vscode.ChatResponseStream, prompt?: string) {
    stream.markdown('🧪 Unit Testing Assistant\n\nI can help you with:\n- Creating test templates\n- Test case suggestions\n- Test coverage analysis');
}

async function handleMermaidSyntax(stream: vscode.ChatResponseStream, prompt?: string) {
    stream.markdown('📊 Mermaid Diagram Assistant\n\nI can help you with:\n- Converting logic to diagrams\n- Creating flowcharts\n- Sequence diagrams');
}

async function handleCodeConversion(stream: vscode.ChatResponseStream, prompt?: string) {
    stream.markdown('🔄 Code Conversion Assistant\n\nI can help you with:\n- Converting between languages\n- Modernizing legacy code\n- Code refactoring');
}

async function handleCustomCommand(stream: vscode.ChatResponseStream, prompt?: string) {
    stream.markdown('🛠️ Custom Assistant\n\nI can help you with custom tasks. Please describe what you need help with.');
}

// This method is called when your extension is deactivated
export function deactivate() {}
