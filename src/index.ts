import { f } from './a'

const id = <T>(x: T): T => x

@id
export class Test {
  method() {
    f()
  }
}

f()