import { page } from '$app/state';

export function createRouteUtils() {
	return {
		/** Raw array of URL path segments (reactively computed via getter) */
		get segments(): string[] {
			return page.url.pathname.split('/').filter(Boolean);
		},

		/** Current route depth (number of segments) */
		get depth(): number {
			return this.segments.length;
		},

		/** The current full pathname */
		get pathname(): string {
			return page.url.pathname;
		},

		/** 
		 * Checks if a segment at a specific index equals a given string.
		 * Supports negative indexing (e.g., -1 for the last segment).
		 */
		isSegmentAt(index: number, value: string): boolean {
			const segs = this.segments;
			const targetIndex = index < 0 ? segs.length + index : index;
			return segs[targetIndex] === value;
		},

		/** Checks if any segment in the current route matches the given string */
		hasSegment(value: string): boolean {
			return this.segments.includes(value);
		},

		/** Gets the segment at a specific index (with optional negative indexing support) */
		getSegment(index: number): string | undefined {
			const segs = this.segments;
			const targetIndex = index < 0 ? segs.length + index : index;
			return segs[targetIndex];
		},

		/** Checks if the current route starts with a specific sequence of segments */
		startsWith(pathSegments: string[]): boolean {
			const segs = this.segments;
			if (pathSegments.length > segs.length) return false;
			return pathSegments.every((seg, i) => segs[i] === seg);
		}
	};
}

/** 
 * Global singleton instance. 
 * Usage in components: `import { route } from "#site/routes"`
 */
export const route = createRouteUtils();