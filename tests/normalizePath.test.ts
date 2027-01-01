import { describe, it, expect } from "vitest"
import { normalizePath } from "../src/utils"

describe.skipIf(process.platform === "win32")("normalizePath", () => {
	it("strips a leading file:// scheme", () => {
		expect(normalizePath("file:///home/user/a.txt")).toBe("/home/user/a.txt")
	})

	it("keeps file: when it is part of a file or directory name", () => {
		expect(normalizePath("/home/user/file:a.txt")).toBe("/home/user/file:a.txt")
		expect(normalizePath("/home/user/file:/a.txt")).toBe("/home/user/file:/a.txt")
	})
})
