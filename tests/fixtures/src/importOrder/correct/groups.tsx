import path from "node:path"

import react from "react"

import eslint from "eslint"
import globals from "globals"

import { parent } from "../parent.js"

import { sibling } from "./sibling.js"

import { index } from "./index.js"

export const groups = [path, react, eslint, globals, parent, sibling, index]
