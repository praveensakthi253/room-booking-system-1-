import { describe, expect, it } from "vitest"
import { permissionsFor, verifyCredentials } from "../lib/demo-accounts"
import { safeRedirectPath } from "../lib/safe-redirect"

describe("verifyCredentials", () => {
  it("signs in the demo accounts with their real roles", async () => {
    expect((await verifyCredentials("student@uow.edu.au", "demo123"))?.role).toBe("student")
    expect((await verifyCredentials("STAFF@uow.edu.au ", "demo123"))?.role).toBe("staff")
  })

  it("rejects a wrong password and an unknown email the same way", async () => {
    expect(await verifyCredentials("student@uow.edu.au", "wrong-password")).toBeNull()
    expect(await verifyCredentials("someone.staff@uow.edu.au", "demo123")).toBeNull()
  })

  it("does not grant staff permissions to students", () => {
    expect(permissionsFor("student")).not.toContain("manage_rooms")
    expect(permissionsFor("staff")).toContain("manage_rooms")
  })
})

describe("safeRedirectPath", () => {
  it("allows paths on this site", () => {
    expect(safeRedirectPath("/room/room1")).toBe("/room/room1")
  })

  it("blocks redirects to other sites", () => {
    for (const bad of ["https://evil.example", "//evil.example", "/\\evil.example", "javascript:alert(1)", "/", ""]) {
      expect(safeRedirectPath(bad)).toBeNull()
    }
  })
})
