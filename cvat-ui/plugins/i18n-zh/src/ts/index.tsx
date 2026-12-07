// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

import dict from './dict';
import patterns from './patterns';

const TRANSLATABLE_ATTRIBUTES = ['placeholder', 'title', 'aria-label'];
const SKIPPED_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'CODE', 'PRE']);

function normalize(text: string): string {
    return text.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
}

function lookup(text: string): string | undefined {
    const key = normalize(text);
    if (!key) {
        return undefined;
    }
    if (Object.prototype.hasOwnProperty.call(dict, key)) {
        return dict[key];
    }
    return lookupPattern(key);
}

function lookupPattern(normalizedText: string): string | undefined {
    for (const { pattern, replacement } of patterns) {
        const match = normalizedText.match(pattern);
        if (!match) {
            continue;
        }
        if (typeof replacement === 'function') {
            return replacement(match);
        }
        return match.slice(1).reduce<string>(
            (result, group, index) => result.replace(`$${index + 1}`, group),
            replacement,
        );
    }
    return undefined;
}

function translateTextNode(node: Text): void {
    const original = node.nodeValue;
    if (!original) {
        return;
    }

    const trimmed = original.trim();
    if (!trimmed) {
        return;
    }

    const translated = lookup(trimmed);
    if (!translated) {
        return;
    }

    const start = original.indexOf(trimmed);
    node.nodeValue = `${original.slice(0, start)}${translated}${original.slice(start + trimmed.length)}`;
}

function translateAttributes(element: Element): void {
    TRANSLATABLE_ATTRIBUTES.forEach((attribute) => {
        const value = element.getAttribute(attribute);
        if (!value) {
            return;
        }
        const translated = lookup(value);
        if (translated) {
            element.setAttribute(attribute, translated);
        }
    });
}

function translateTree(root: Node): void {
    if (root.nodeType === Node.TEXT_NODE) {
        translateTextNode(root as Text);
        return;
    }

    if (root.nodeType === Node.ELEMENT_NODE) {
        const element = root as Element;
        if (SKIPPED_TAGS.has(element.tagName)) {
            return;
        }
        if ((element as HTMLElement).isContentEditable) {
            return;
        }
        translateAttributes(element);
    } else if (root.nodeType !== Node.DOCUMENT_FRAGMENT_NODE) {
        return;
    }

    root.childNodes.forEach(translateTree);
}

function handleRecords(records: MutationRecord[]): void {
    records.forEach((record) => {
        if (record.type === 'characterData') {
            translateTextNode(record.target as Text);
            return;
        }
        if (record.type === 'attributes') {
            translateAttributes(record.target as Element);
            return;
        }
        record.addedNodes.forEach(translateTree);
    });
}

const observer = new MutationObserver(handleRecords);
let started = false;

function start(): void {
    if (started || !document.body) {
        return;
    }
    started = true;

    translateTree(document.body);
    observer.observe(document.body, {
        subtree: true,
        childList: true,
        characterData: true,
        attributes: true,
        attributeFilter: TRANSLATABLE_ATTRIBUTES,
    });
}

// Side-effect only plugin: it does not register any component.
export default function i18nZhPlugin(): void {}

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    // `plugins.ready` is dispatched once the application store and the plugin
    // registry are available, which guarantees the React tree is mounted.
    window.addEventListener('plugins.ready', start, { once: true });

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start, { once: true });
    } else {
        start();
    }
}
