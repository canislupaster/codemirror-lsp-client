export { LSPClient, WorkspaceMapping } from "./client";
export type { LSPClientConfig, LSPClientExtension, Transport } from "./client";
export { serverCompletion, serverCompletionSource } from "./completion";
export {
	jumpToDeclaration,
	jumpToDefinition,
	jumpToDefinitionKeymap,
	jumpToImplementation,
	jumpToTypeDefinition,
} from "./definition";
export { serverDiagnostics } from "./diagnostics";
export { formatDocument, formatKeymap } from "./formatting";
export { hoverTooltips } from "./hover";
export { LSPPlugin } from "./plugin";
export {
	closeReferencePanel,
	findReferences,
	findReferencesKeymap,
} from "./references";
export { renameKeymap, renameSymbol } from "./rename";
export {
	nextSignature,
	prevSignature,
	showSignatureHelp,
	signatureHelp,
	signatureKeymap,
} from "./signature";
export { Workspace } from "./workspace";
export type { WorkspaceFile } from "./workspace";

import type { Extension } from "@codemirror/state";
import { keymap } from "@codemirror/view";
import { LSPClient, type LSPClientExtension } from "./client";
import { serverCompletion } from "./completion";
import { jumpToDefinitionKeymap } from "./definition";
import { serverDiagnostics } from "./diagnostics";
import { formatKeymap } from "./formatting";
import { hoverTooltips } from "./hover";
import { LSPPlugin } from "./plugin";
import { findReferencesKeymap } from "./references";
import { renameKeymap } from "./rename";
import { signatureHelp } from "./signature";

/// Returns an extension that enables the [LSP
/// plugin](#lsp-client.LSPPlugin) as well as LSP based
/// autocompletion, hover tooltips, and signature help, along with the
/// keymaps for reformatting, renaming symbols, jumping to definition,
/// and finding references.
///
/// This function is deprecated. Prefer to directly use
/// [`LSPPlugin.create`](#lsp-client.LSPPlugin^create) and either add
/// the extensions you need directly, or configure them in the client
/// via [`languageServerExtensions`](#lsp-client.languageServerExtensions).
export function languageServerSupport(
	client: LSPClient,
	uri: string,
	languageID?: string,
): Extension {
	return [
		LSPPlugin.create(client, uri, languageID),
		serverCompletion(),
		hoverTooltips(),
		keymap.of([
			...formatKeymap,
			...renameKeymap,
			...jumpToDefinitionKeymap,
			...findReferencesKeymap,
		]),
		signatureHelp(),
	];
}

/// This function bundles all the extensions defined in this package,
/// in a way that can be passed to the
/// [`extensions`](#lsp-client.LSPClientConfig.extensions) option to
/// `LSPClient`.
export function languageServerExtensions(): readonly (Extension
	| LSPClientExtension)[] {
	return [
		serverCompletion(),
		hoverTooltips(),
		keymap.of([
			...formatKeymap,
			...renameKeymap,
			...jumpToDefinitionKeymap,
			...findReferencesKeymap,
		]),
		signatureHelp(),
		serverDiagnostics(),
	];
}
