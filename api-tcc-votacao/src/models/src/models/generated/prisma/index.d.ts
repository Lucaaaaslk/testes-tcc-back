
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Series
 * 
 */
export type Series = $Result.DefaultSelection<Prisma.$SeriesPayload>
/**
 * Model Turmas
 * 
 */
export type Turmas = $Result.DefaultSelection<Prisma.$TurmasPayload>
/**
 * Model Projetos
 * 
 */
export type Projetos = $Result.DefaultSelection<Prisma.$ProjetosPayload>
/**
 * Model Votos
 * 
 */
export type Votos = $Result.DefaultSelection<Prisma.$VotosPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Series
 * const series = await prisma.series.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Series
   * const series = await prisma.series.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.series`: Exposes CRUD operations for the **Series** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Series
    * const series = await prisma.series.findMany()
    * ```
    */
  get series(): Prisma.SeriesDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.turmas`: Exposes CRUD operations for the **Turmas** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Turmas
    * const turmas = await prisma.turmas.findMany()
    * ```
    */
  get turmas(): Prisma.TurmasDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.projetos`: Exposes CRUD operations for the **Projetos** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Projetos
    * const projetos = await prisma.projetos.findMany()
    * ```
    */
  get projetos(): Prisma.ProjetosDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.votos`: Exposes CRUD operations for the **Votos** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Votos
    * const votos = await prisma.votos.findMany()
    * ```
    */
  get votos(): Prisma.VotosDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.16.3
   * Query Engine version: bb420e667c1820a8c05a38023385f6cc7ef8e83a
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Series: 'Series',
    Turmas: 'Turmas',
    Projetos: 'Projetos',
    Votos: 'Votos'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "series" | "turmas" | "projetos" | "votos"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Series: {
        payload: Prisma.$SeriesPayload<ExtArgs>
        fields: Prisma.SeriesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SeriesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeriesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SeriesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeriesPayload>
          }
          findFirst: {
            args: Prisma.SeriesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeriesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SeriesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeriesPayload>
          }
          findMany: {
            args: Prisma.SeriesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeriesPayload>[]
          }
          create: {
            args: Prisma.SeriesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeriesPayload>
          }
          createMany: {
            args: Prisma.SeriesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SeriesCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeriesPayload>[]
          }
          delete: {
            args: Prisma.SeriesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeriesPayload>
          }
          update: {
            args: Prisma.SeriesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeriesPayload>
          }
          deleteMany: {
            args: Prisma.SeriesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SeriesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SeriesUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeriesPayload>[]
          }
          upsert: {
            args: Prisma.SeriesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeriesPayload>
          }
          aggregate: {
            args: Prisma.SeriesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSeries>
          }
          groupBy: {
            args: Prisma.SeriesGroupByArgs<ExtArgs>
            result: $Utils.Optional<SeriesGroupByOutputType>[]
          }
          count: {
            args: Prisma.SeriesCountArgs<ExtArgs>
            result: $Utils.Optional<SeriesCountAggregateOutputType> | number
          }
        }
      }
      Turmas: {
        payload: Prisma.$TurmasPayload<ExtArgs>
        fields: Prisma.TurmasFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TurmasFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TurmasPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TurmasFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TurmasPayload>
          }
          findFirst: {
            args: Prisma.TurmasFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TurmasPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TurmasFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TurmasPayload>
          }
          findMany: {
            args: Prisma.TurmasFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TurmasPayload>[]
          }
          create: {
            args: Prisma.TurmasCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TurmasPayload>
          }
          createMany: {
            args: Prisma.TurmasCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TurmasCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TurmasPayload>[]
          }
          delete: {
            args: Prisma.TurmasDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TurmasPayload>
          }
          update: {
            args: Prisma.TurmasUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TurmasPayload>
          }
          deleteMany: {
            args: Prisma.TurmasDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TurmasUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TurmasUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TurmasPayload>[]
          }
          upsert: {
            args: Prisma.TurmasUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TurmasPayload>
          }
          aggregate: {
            args: Prisma.TurmasAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTurmas>
          }
          groupBy: {
            args: Prisma.TurmasGroupByArgs<ExtArgs>
            result: $Utils.Optional<TurmasGroupByOutputType>[]
          }
          count: {
            args: Prisma.TurmasCountArgs<ExtArgs>
            result: $Utils.Optional<TurmasCountAggregateOutputType> | number
          }
        }
      }
      Projetos: {
        payload: Prisma.$ProjetosPayload<ExtArgs>
        fields: Prisma.ProjetosFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProjetosFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjetosPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProjetosFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjetosPayload>
          }
          findFirst: {
            args: Prisma.ProjetosFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjetosPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProjetosFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjetosPayload>
          }
          findMany: {
            args: Prisma.ProjetosFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjetosPayload>[]
          }
          create: {
            args: Prisma.ProjetosCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjetosPayload>
          }
          createMany: {
            args: Prisma.ProjetosCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProjetosCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjetosPayload>[]
          }
          delete: {
            args: Prisma.ProjetosDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjetosPayload>
          }
          update: {
            args: Prisma.ProjetosUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjetosPayload>
          }
          deleteMany: {
            args: Prisma.ProjetosDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProjetosUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProjetosUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjetosPayload>[]
          }
          upsert: {
            args: Prisma.ProjetosUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjetosPayload>
          }
          aggregate: {
            args: Prisma.ProjetosAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProjetos>
          }
          groupBy: {
            args: Prisma.ProjetosGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProjetosGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProjetosCountArgs<ExtArgs>
            result: $Utils.Optional<ProjetosCountAggregateOutputType> | number
          }
        }
      }
      Votos: {
        payload: Prisma.$VotosPayload<ExtArgs>
        fields: Prisma.VotosFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VotosFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotosPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VotosFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotosPayload>
          }
          findFirst: {
            args: Prisma.VotosFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotosPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VotosFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotosPayload>
          }
          findMany: {
            args: Prisma.VotosFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotosPayload>[]
          }
          create: {
            args: Prisma.VotosCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotosPayload>
          }
          createMany: {
            args: Prisma.VotosCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VotosCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotosPayload>[]
          }
          delete: {
            args: Prisma.VotosDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotosPayload>
          }
          update: {
            args: Prisma.VotosUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotosPayload>
          }
          deleteMany: {
            args: Prisma.VotosDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VotosUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.VotosUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotosPayload>[]
          }
          upsert: {
            args: Prisma.VotosUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotosPayload>
          }
          aggregate: {
            args: Prisma.VotosAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVotos>
          }
          groupBy: {
            args: Prisma.VotosGroupByArgs<ExtArgs>
            result: $Utils.Optional<VotosGroupByOutputType>[]
          }
          count: {
            args: Prisma.VotosCountArgs<ExtArgs>
            result: $Utils.Optional<VotosCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    series?: SeriesOmit
    turmas?: TurmasOmit
    projetos?: ProjetosOmit
    votos?: VotosOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type SeriesCountOutputType
   */

  export type SeriesCountOutputType = {
    turmas: number
  }

  export type SeriesCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    turmas?: boolean | SeriesCountOutputTypeCountTurmasArgs
  }

  // Custom InputTypes
  /**
   * SeriesCountOutputType without action
   */
  export type SeriesCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeriesCountOutputType
     */
    select?: SeriesCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * SeriesCountOutputType without action
   */
  export type SeriesCountOutputTypeCountTurmasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TurmasWhereInput
  }


  /**
   * Count Type TurmasCountOutputType
   */

  export type TurmasCountOutputType = {
    projetos: number
  }

  export type TurmasCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    projetos?: boolean | TurmasCountOutputTypeCountProjetosArgs
  }

  // Custom InputTypes
  /**
   * TurmasCountOutputType without action
   */
  export type TurmasCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TurmasCountOutputType
     */
    select?: TurmasCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TurmasCountOutputType without action
   */
  export type TurmasCountOutputTypeCountProjetosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjetosWhereInput
  }


  /**
   * Count Type ProjetosCountOutputType
   */

  export type ProjetosCountOutputType = {
    votos: number
  }

  export type ProjetosCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    votos?: boolean | ProjetosCountOutputTypeCountVotosArgs
  }

  // Custom InputTypes
  /**
   * ProjetosCountOutputType without action
   */
  export type ProjetosCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjetosCountOutputType
     */
    select?: ProjetosCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ProjetosCountOutputType without action
   */
  export type ProjetosCountOutputTypeCountVotosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VotosWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Series
   */

  export type AggregateSeries = {
    _count: SeriesCountAggregateOutputType | null
    _avg: SeriesAvgAggregateOutputType | null
    _sum: SeriesSumAggregateOutputType | null
    _min: SeriesMinAggregateOutputType | null
    _max: SeriesMaxAggregateOutputType | null
  }

  export type SeriesAvgAggregateOutputType = {
    id_serie: number | null
  }

  export type SeriesSumAggregateOutputType = {
    id_serie: number | null
  }

  export type SeriesMinAggregateOutputType = {
    id_serie: number | null
    nome_serie: string | null
  }

  export type SeriesMaxAggregateOutputType = {
    id_serie: number | null
    nome_serie: string | null
  }

  export type SeriesCountAggregateOutputType = {
    id_serie: number
    nome_serie: number
    _all: number
  }


  export type SeriesAvgAggregateInputType = {
    id_serie?: true
  }

  export type SeriesSumAggregateInputType = {
    id_serie?: true
  }

  export type SeriesMinAggregateInputType = {
    id_serie?: true
    nome_serie?: true
  }

  export type SeriesMaxAggregateInputType = {
    id_serie?: true
    nome_serie?: true
  }

  export type SeriesCountAggregateInputType = {
    id_serie?: true
    nome_serie?: true
    _all?: true
  }

  export type SeriesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Series to aggregate.
     */
    where?: SeriesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Series to fetch.
     */
    orderBy?: SeriesOrderByWithRelationInput | SeriesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SeriesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Series from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Series.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Series
    **/
    _count?: true | SeriesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SeriesAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SeriesSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SeriesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SeriesMaxAggregateInputType
  }

  export type GetSeriesAggregateType<T extends SeriesAggregateArgs> = {
        [P in keyof T & keyof AggregateSeries]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSeries[P]>
      : GetScalarType<T[P], AggregateSeries[P]>
  }




  export type SeriesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SeriesWhereInput
    orderBy?: SeriesOrderByWithAggregationInput | SeriesOrderByWithAggregationInput[]
    by: SeriesScalarFieldEnum[] | SeriesScalarFieldEnum
    having?: SeriesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SeriesCountAggregateInputType | true
    _avg?: SeriesAvgAggregateInputType
    _sum?: SeriesSumAggregateInputType
    _min?: SeriesMinAggregateInputType
    _max?: SeriesMaxAggregateInputType
  }

  export type SeriesGroupByOutputType = {
    id_serie: number
    nome_serie: string
    _count: SeriesCountAggregateOutputType | null
    _avg: SeriesAvgAggregateOutputType | null
    _sum: SeriesSumAggregateOutputType | null
    _min: SeriesMinAggregateOutputType | null
    _max: SeriesMaxAggregateOutputType | null
  }

  type GetSeriesGroupByPayload<T extends SeriesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SeriesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SeriesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SeriesGroupByOutputType[P]>
            : GetScalarType<T[P], SeriesGroupByOutputType[P]>
        }
      >
    >


  export type SeriesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_serie?: boolean
    nome_serie?: boolean
    turmas?: boolean | Series$turmasArgs<ExtArgs>
    _count?: boolean | SeriesCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["series"]>

  export type SeriesSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_serie?: boolean
    nome_serie?: boolean
  }, ExtArgs["result"]["series"]>

  export type SeriesSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_serie?: boolean
    nome_serie?: boolean
  }, ExtArgs["result"]["series"]>

  export type SeriesSelectScalar = {
    id_serie?: boolean
    nome_serie?: boolean
  }

  export type SeriesOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id_serie" | "nome_serie", ExtArgs["result"]["series"]>
  export type SeriesInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    turmas?: boolean | Series$turmasArgs<ExtArgs>
    _count?: boolean | SeriesCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type SeriesIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type SeriesIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $SeriesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Series"
    objects: {
      turmas: Prisma.$TurmasPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id_serie: number
      nome_serie: string
    }, ExtArgs["result"]["series"]>
    composites: {}
  }

  type SeriesGetPayload<S extends boolean | null | undefined | SeriesDefaultArgs> = $Result.GetResult<Prisma.$SeriesPayload, S>

  type SeriesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SeriesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SeriesCountAggregateInputType | true
    }

  export interface SeriesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Series'], meta: { name: 'Series' } }
    /**
     * Find zero or one Series that matches the filter.
     * @param {SeriesFindUniqueArgs} args - Arguments to find a Series
     * @example
     * // Get one Series
     * const series = await prisma.series.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SeriesFindUniqueArgs>(args: SelectSubset<T, SeriesFindUniqueArgs<ExtArgs>>): Prisma__SeriesClient<$Result.GetResult<Prisma.$SeriesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Series that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SeriesFindUniqueOrThrowArgs} args - Arguments to find a Series
     * @example
     * // Get one Series
     * const series = await prisma.series.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SeriesFindUniqueOrThrowArgs>(args: SelectSubset<T, SeriesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SeriesClient<$Result.GetResult<Prisma.$SeriesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Series that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeriesFindFirstArgs} args - Arguments to find a Series
     * @example
     * // Get one Series
     * const series = await prisma.series.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SeriesFindFirstArgs>(args?: SelectSubset<T, SeriesFindFirstArgs<ExtArgs>>): Prisma__SeriesClient<$Result.GetResult<Prisma.$SeriesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Series that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeriesFindFirstOrThrowArgs} args - Arguments to find a Series
     * @example
     * // Get one Series
     * const series = await prisma.series.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SeriesFindFirstOrThrowArgs>(args?: SelectSubset<T, SeriesFindFirstOrThrowArgs<ExtArgs>>): Prisma__SeriesClient<$Result.GetResult<Prisma.$SeriesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Series that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeriesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Series
     * const series = await prisma.series.findMany()
     * 
     * // Get first 10 Series
     * const series = await prisma.series.findMany({ take: 10 })
     * 
     * // Only select the `id_serie`
     * const seriesWithId_serieOnly = await prisma.series.findMany({ select: { id_serie: true } })
     * 
     */
    findMany<T extends SeriesFindManyArgs>(args?: SelectSubset<T, SeriesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SeriesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Series.
     * @param {SeriesCreateArgs} args - Arguments to create a Series.
     * @example
     * // Create one Series
     * const Series = await prisma.series.create({
     *   data: {
     *     // ... data to create a Series
     *   }
     * })
     * 
     */
    create<T extends SeriesCreateArgs>(args: SelectSubset<T, SeriesCreateArgs<ExtArgs>>): Prisma__SeriesClient<$Result.GetResult<Prisma.$SeriesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Series.
     * @param {SeriesCreateManyArgs} args - Arguments to create many Series.
     * @example
     * // Create many Series
     * const series = await prisma.series.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SeriesCreateManyArgs>(args?: SelectSubset<T, SeriesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Series and returns the data saved in the database.
     * @param {SeriesCreateManyAndReturnArgs} args - Arguments to create many Series.
     * @example
     * // Create many Series
     * const series = await prisma.series.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Series and only return the `id_serie`
     * const seriesWithId_serieOnly = await prisma.series.createManyAndReturn({
     *   select: { id_serie: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SeriesCreateManyAndReturnArgs>(args?: SelectSubset<T, SeriesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SeriesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Series.
     * @param {SeriesDeleteArgs} args - Arguments to delete one Series.
     * @example
     * // Delete one Series
     * const Series = await prisma.series.delete({
     *   where: {
     *     // ... filter to delete one Series
     *   }
     * })
     * 
     */
    delete<T extends SeriesDeleteArgs>(args: SelectSubset<T, SeriesDeleteArgs<ExtArgs>>): Prisma__SeriesClient<$Result.GetResult<Prisma.$SeriesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Series.
     * @param {SeriesUpdateArgs} args - Arguments to update one Series.
     * @example
     * // Update one Series
     * const series = await prisma.series.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SeriesUpdateArgs>(args: SelectSubset<T, SeriesUpdateArgs<ExtArgs>>): Prisma__SeriesClient<$Result.GetResult<Prisma.$SeriesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Series.
     * @param {SeriesDeleteManyArgs} args - Arguments to filter Series to delete.
     * @example
     * // Delete a few Series
     * const { count } = await prisma.series.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SeriesDeleteManyArgs>(args?: SelectSubset<T, SeriesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Series.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeriesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Series
     * const series = await prisma.series.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SeriesUpdateManyArgs>(args: SelectSubset<T, SeriesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Series and returns the data updated in the database.
     * @param {SeriesUpdateManyAndReturnArgs} args - Arguments to update many Series.
     * @example
     * // Update many Series
     * const series = await prisma.series.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Series and only return the `id_serie`
     * const seriesWithId_serieOnly = await prisma.series.updateManyAndReturn({
     *   select: { id_serie: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SeriesUpdateManyAndReturnArgs>(args: SelectSubset<T, SeriesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SeriesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Series.
     * @param {SeriesUpsertArgs} args - Arguments to update or create a Series.
     * @example
     * // Update or create a Series
     * const series = await prisma.series.upsert({
     *   create: {
     *     // ... data to create a Series
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Series we want to update
     *   }
     * })
     */
    upsert<T extends SeriesUpsertArgs>(args: SelectSubset<T, SeriesUpsertArgs<ExtArgs>>): Prisma__SeriesClient<$Result.GetResult<Prisma.$SeriesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Series.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeriesCountArgs} args - Arguments to filter Series to count.
     * @example
     * // Count the number of Series
     * const count = await prisma.series.count({
     *   where: {
     *     // ... the filter for the Series we want to count
     *   }
     * })
    **/
    count<T extends SeriesCountArgs>(
      args?: Subset<T, SeriesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SeriesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Series.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeriesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SeriesAggregateArgs>(args: Subset<T, SeriesAggregateArgs>): Prisma.PrismaPromise<GetSeriesAggregateType<T>>

    /**
     * Group by Series.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeriesGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SeriesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SeriesGroupByArgs['orderBy'] }
        : { orderBy?: SeriesGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SeriesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSeriesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Series model
   */
  readonly fields: SeriesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Series.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SeriesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    turmas<T extends Series$turmasArgs<ExtArgs> = {}>(args?: Subset<T, Series$turmasArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TurmasPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Series model
   */
  interface SeriesFieldRefs {
    readonly id_serie: FieldRef<"Series", 'Int'>
    readonly nome_serie: FieldRef<"Series", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Series findUnique
   */
  export type SeriesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Series
     */
    select?: SeriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Series
     */
    omit?: SeriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeriesInclude<ExtArgs> | null
    /**
     * Filter, which Series to fetch.
     */
    where: SeriesWhereUniqueInput
  }

  /**
   * Series findUniqueOrThrow
   */
  export type SeriesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Series
     */
    select?: SeriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Series
     */
    omit?: SeriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeriesInclude<ExtArgs> | null
    /**
     * Filter, which Series to fetch.
     */
    where: SeriesWhereUniqueInput
  }

  /**
   * Series findFirst
   */
  export type SeriesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Series
     */
    select?: SeriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Series
     */
    omit?: SeriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeriesInclude<ExtArgs> | null
    /**
     * Filter, which Series to fetch.
     */
    where?: SeriesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Series to fetch.
     */
    orderBy?: SeriesOrderByWithRelationInput | SeriesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Series.
     */
    cursor?: SeriesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Series from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Series.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Series.
     */
    distinct?: SeriesScalarFieldEnum | SeriesScalarFieldEnum[]
  }

  /**
   * Series findFirstOrThrow
   */
  export type SeriesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Series
     */
    select?: SeriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Series
     */
    omit?: SeriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeriesInclude<ExtArgs> | null
    /**
     * Filter, which Series to fetch.
     */
    where?: SeriesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Series to fetch.
     */
    orderBy?: SeriesOrderByWithRelationInput | SeriesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Series.
     */
    cursor?: SeriesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Series from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Series.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Series.
     */
    distinct?: SeriesScalarFieldEnum | SeriesScalarFieldEnum[]
  }

  /**
   * Series findMany
   */
  export type SeriesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Series
     */
    select?: SeriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Series
     */
    omit?: SeriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeriesInclude<ExtArgs> | null
    /**
     * Filter, which Series to fetch.
     */
    where?: SeriesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Series to fetch.
     */
    orderBy?: SeriesOrderByWithRelationInput | SeriesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Series.
     */
    cursor?: SeriesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Series from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Series.
     */
    skip?: number
    distinct?: SeriesScalarFieldEnum | SeriesScalarFieldEnum[]
  }

  /**
   * Series create
   */
  export type SeriesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Series
     */
    select?: SeriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Series
     */
    omit?: SeriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeriesInclude<ExtArgs> | null
    /**
     * The data needed to create a Series.
     */
    data: XOR<SeriesCreateInput, SeriesUncheckedCreateInput>
  }

  /**
   * Series createMany
   */
  export type SeriesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Series.
     */
    data: SeriesCreateManyInput | SeriesCreateManyInput[]
  }

  /**
   * Series createManyAndReturn
   */
  export type SeriesCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Series
     */
    select?: SeriesSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Series
     */
    omit?: SeriesOmit<ExtArgs> | null
    /**
     * The data used to create many Series.
     */
    data: SeriesCreateManyInput | SeriesCreateManyInput[]
  }

  /**
   * Series update
   */
  export type SeriesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Series
     */
    select?: SeriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Series
     */
    omit?: SeriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeriesInclude<ExtArgs> | null
    /**
     * The data needed to update a Series.
     */
    data: XOR<SeriesUpdateInput, SeriesUncheckedUpdateInput>
    /**
     * Choose, which Series to update.
     */
    where: SeriesWhereUniqueInput
  }

  /**
   * Series updateMany
   */
  export type SeriesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Series.
     */
    data: XOR<SeriesUpdateManyMutationInput, SeriesUncheckedUpdateManyInput>
    /**
     * Filter which Series to update
     */
    where?: SeriesWhereInput
    /**
     * Limit how many Series to update.
     */
    limit?: number
  }

  /**
   * Series updateManyAndReturn
   */
  export type SeriesUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Series
     */
    select?: SeriesSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Series
     */
    omit?: SeriesOmit<ExtArgs> | null
    /**
     * The data used to update Series.
     */
    data: XOR<SeriesUpdateManyMutationInput, SeriesUncheckedUpdateManyInput>
    /**
     * Filter which Series to update
     */
    where?: SeriesWhereInput
    /**
     * Limit how many Series to update.
     */
    limit?: number
  }

  /**
   * Series upsert
   */
  export type SeriesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Series
     */
    select?: SeriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Series
     */
    omit?: SeriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeriesInclude<ExtArgs> | null
    /**
     * The filter to search for the Series to update in case it exists.
     */
    where: SeriesWhereUniqueInput
    /**
     * In case the Series found by the `where` argument doesn't exist, create a new Series with this data.
     */
    create: XOR<SeriesCreateInput, SeriesUncheckedCreateInput>
    /**
     * In case the Series was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SeriesUpdateInput, SeriesUncheckedUpdateInput>
  }

  /**
   * Series delete
   */
  export type SeriesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Series
     */
    select?: SeriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Series
     */
    omit?: SeriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeriesInclude<ExtArgs> | null
    /**
     * Filter which Series to delete.
     */
    where: SeriesWhereUniqueInput
  }

  /**
   * Series deleteMany
   */
  export type SeriesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Series to delete
     */
    where?: SeriesWhereInput
    /**
     * Limit how many Series to delete.
     */
    limit?: number
  }

  /**
   * Series.turmas
   */
  export type Series$turmasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Turmas
     */
    select?: TurmasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Turmas
     */
    omit?: TurmasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TurmasInclude<ExtArgs> | null
    where?: TurmasWhereInput
    orderBy?: TurmasOrderByWithRelationInput | TurmasOrderByWithRelationInput[]
    cursor?: TurmasWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TurmasScalarFieldEnum | TurmasScalarFieldEnum[]
  }

  /**
   * Series without action
   */
  export type SeriesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Series
     */
    select?: SeriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Series
     */
    omit?: SeriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeriesInclude<ExtArgs> | null
  }


  /**
   * Model Turmas
   */

  export type AggregateTurmas = {
    _count: TurmasCountAggregateOutputType | null
    _avg: TurmasAvgAggregateOutputType | null
    _sum: TurmasSumAggregateOutputType | null
    _min: TurmasMinAggregateOutputType | null
    _max: TurmasMaxAggregateOutputType | null
  }

  export type TurmasAvgAggregateOutputType = {
    id_turma: number | null
    id_serie: number | null
  }

  export type TurmasSumAggregateOutputType = {
    id_turma: number | null
    id_serie: number | null
  }

  export type TurmasMinAggregateOutputType = {
    id_turma: number | null
    id_serie: number | null
    nome_turma: string | null
  }

  export type TurmasMaxAggregateOutputType = {
    id_turma: number | null
    id_serie: number | null
    nome_turma: string | null
  }

  export type TurmasCountAggregateOutputType = {
    id_turma: number
    id_serie: number
    nome_turma: number
    _all: number
  }


  export type TurmasAvgAggregateInputType = {
    id_turma?: true
    id_serie?: true
  }

  export type TurmasSumAggregateInputType = {
    id_turma?: true
    id_serie?: true
  }

  export type TurmasMinAggregateInputType = {
    id_turma?: true
    id_serie?: true
    nome_turma?: true
  }

  export type TurmasMaxAggregateInputType = {
    id_turma?: true
    id_serie?: true
    nome_turma?: true
  }

  export type TurmasCountAggregateInputType = {
    id_turma?: true
    id_serie?: true
    nome_turma?: true
    _all?: true
  }

  export type TurmasAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Turmas to aggregate.
     */
    where?: TurmasWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Turmas to fetch.
     */
    orderBy?: TurmasOrderByWithRelationInput | TurmasOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TurmasWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Turmas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Turmas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Turmas
    **/
    _count?: true | TurmasCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TurmasAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TurmasSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TurmasMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TurmasMaxAggregateInputType
  }

  export type GetTurmasAggregateType<T extends TurmasAggregateArgs> = {
        [P in keyof T & keyof AggregateTurmas]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTurmas[P]>
      : GetScalarType<T[P], AggregateTurmas[P]>
  }




  export type TurmasGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TurmasWhereInput
    orderBy?: TurmasOrderByWithAggregationInput | TurmasOrderByWithAggregationInput[]
    by: TurmasScalarFieldEnum[] | TurmasScalarFieldEnum
    having?: TurmasScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TurmasCountAggregateInputType | true
    _avg?: TurmasAvgAggregateInputType
    _sum?: TurmasSumAggregateInputType
    _min?: TurmasMinAggregateInputType
    _max?: TurmasMaxAggregateInputType
  }

  export type TurmasGroupByOutputType = {
    id_turma: number
    id_serie: number
    nome_turma: string
    _count: TurmasCountAggregateOutputType | null
    _avg: TurmasAvgAggregateOutputType | null
    _sum: TurmasSumAggregateOutputType | null
    _min: TurmasMinAggregateOutputType | null
    _max: TurmasMaxAggregateOutputType | null
  }

  type GetTurmasGroupByPayload<T extends TurmasGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TurmasGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TurmasGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TurmasGroupByOutputType[P]>
            : GetScalarType<T[P], TurmasGroupByOutputType[P]>
        }
      >
    >


  export type TurmasSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_turma?: boolean
    id_serie?: boolean
    nome_turma?: boolean
    series?: boolean | SeriesDefaultArgs<ExtArgs>
    projetos?: boolean | Turmas$projetosArgs<ExtArgs>
    _count?: boolean | TurmasCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["turmas"]>

  export type TurmasSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_turma?: boolean
    id_serie?: boolean
    nome_turma?: boolean
    series?: boolean | SeriesDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["turmas"]>

  export type TurmasSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_turma?: boolean
    id_serie?: boolean
    nome_turma?: boolean
    series?: boolean | SeriesDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["turmas"]>

  export type TurmasSelectScalar = {
    id_turma?: boolean
    id_serie?: boolean
    nome_turma?: boolean
  }

  export type TurmasOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id_turma" | "id_serie" | "nome_turma", ExtArgs["result"]["turmas"]>
  export type TurmasInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    series?: boolean | SeriesDefaultArgs<ExtArgs>
    projetos?: boolean | Turmas$projetosArgs<ExtArgs>
    _count?: boolean | TurmasCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TurmasIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    series?: boolean | SeriesDefaultArgs<ExtArgs>
  }
  export type TurmasIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    series?: boolean | SeriesDefaultArgs<ExtArgs>
  }

  export type $TurmasPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Turmas"
    objects: {
      series: Prisma.$SeriesPayload<ExtArgs>
      projetos: Prisma.$ProjetosPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id_turma: number
      id_serie: number
      nome_turma: string
    }, ExtArgs["result"]["turmas"]>
    composites: {}
  }

  type TurmasGetPayload<S extends boolean | null | undefined | TurmasDefaultArgs> = $Result.GetResult<Prisma.$TurmasPayload, S>

  type TurmasCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TurmasFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TurmasCountAggregateInputType | true
    }

  export interface TurmasDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Turmas'], meta: { name: 'Turmas' } }
    /**
     * Find zero or one Turmas that matches the filter.
     * @param {TurmasFindUniqueArgs} args - Arguments to find a Turmas
     * @example
     * // Get one Turmas
     * const turmas = await prisma.turmas.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TurmasFindUniqueArgs>(args: SelectSubset<T, TurmasFindUniqueArgs<ExtArgs>>): Prisma__TurmasClient<$Result.GetResult<Prisma.$TurmasPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Turmas that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TurmasFindUniqueOrThrowArgs} args - Arguments to find a Turmas
     * @example
     * // Get one Turmas
     * const turmas = await prisma.turmas.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TurmasFindUniqueOrThrowArgs>(args: SelectSubset<T, TurmasFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TurmasClient<$Result.GetResult<Prisma.$TurmasPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Turmas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TurmasFindFirstArgs} args - Arguments to find a Turmas
     * @example
     * // Get one Turmas
     * const turmas = await prisma.turmas.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TurmasFindFirstArgs>(args?: SelectSubset<T, TurmasFindFirstArgs<ExtArgs>>): Prisma__TurmasClient<$Result.GetResult<Prisma.$TurmasPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Turmas that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TurmasFindFirstOrThrowArgs} args - Arguments to find a Turmas
     * @example
     * // Get one Turmas
     * const turmas = await prisma.turmas.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TurmasFindFirstOrThrowArgs>(args?: SelectSubset<T, TurmasFindFirstOrThrowArgs<ExtArgs>>): Prisma__TurmasClient<$Result.GetResult<Prisma.$TurmasPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Turmas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TurmasFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Turmas
     * const turmas = await prisma.turmas.findMany()
     * 
     * // Get first 10 Turmas
     * const turmas = await prisma.turmas.findMany({ take: 10 })
     * 
     * // Only select the `id_turma`
     * const turmasWithId_turmaOnly = await prisma.turmas.findMany({ select: { id_turma: true } })
     * 
     */
    findMany<T extends TurmasFindManyArgs>(args?: SelectSubset<T, TurmasFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TurmasPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Turmas.
     * @param {TurmasCreateArgs} args - Arguments to create a Turmas.
     * @example
     * // Create one Turmas
     * const Turmas = await prisma.turmas.create({
     *   data: {
     *     // ... data to create a Turmas
     *   }
     * })
     * 
     */
    create<T extends TurmasCreateArgs>(args: SelectSubset<T, TurmasCreateArgs<ExtArgs>>): Prisma__TurmasClient<$Result.GetResult<Prisma.$TurmasPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Turmas.
     * @param {TurmasCreateManyArgs} args - Arguments to create many Turmas.
     * @example
     * // Create many Turmas
     * const turmas = await prisma.turmas.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TurmasCreateManyArgs>(args?: SelectSubset<T, TurmasCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Turmas and returns the data saved in the database.
     * @param {TurmasCreateManyAndReturnArgs} args - Arguments to create many Turmas.
     * @example
     * // Create many Turmas
     * const turmas = await prisma.turmas.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Turmas and only return the `id_turma`
     * const turmasWithId_turmaOnly = await prisma.turmas.createManyAndReturn({
     *   select: { id_turma: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TurmasCreateManyAndReturnArgs>(args?: SelectSubset<T, TurmasCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TurmasPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Turmas.
     * @param {TurmasDeleteArgs} args - Arguments to delete one Turmas.
     * @example
     * // Delete one Turmas
     * const Turmas = await prisma.turmas.delete({
     *   where: {
     *     // ... filter to delete one Turmas
     *   }
     * })
     * 
     */
    delete<T extends TurmasDeleteArgs>(args: SelectSubset<T, TurmasDeleteArgs<ExtArgs>>): Prisma__TurmasClient<$Result.GetResult<Prisma.$TurmasPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Turmas.
     * @param {TurmasUpdateArgs} args - Arguments to update one Turmas.
     * @example
     * // Update one Turmas
     * const turmas = await prisma.turmas.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TurmasUpdateArgs>(args: SelectSubset<T, TurmasUpdateArgs<ExtArgs>>): Prisma__TurmasClient<$Result.GetResult<Prisma.$TurmasPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Turmas.
     * @param {TurmasDeleteManyArgs} args - Arguments to filter Turmas to delete.
     * @example
     * // Delete a few Turmas
     * const { count } = await prisma.turmas.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TurmasDeleteManyArgs>(args?: SelectSubset<T, TurmasDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Turmas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TurmasUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Turmas
     * const turmas = await prisma.turmas.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TurmasUpdateManyArgs>(args: SelectSubset<T, TurmasUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Turmas and returns the data updated in the database.
     * @param {TurmasUpdateManyAndReturnArgs} args - Arguments to update many Turmas.
     * @example
     * // Update many Turmas
     * const turmas = await prisma.turmas.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Turmas and only return the `id_turma`
     * const turmasWithId_turmaOnly = await prisma.turmas.updateManyAndReturn({
     *   select: { id_turma: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TurmasUpdateManyAndReturnArgs>(args: SelectSubset<T, TurmasUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TurmasPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Turmas.
     * @param {TurmasUpsertArgs} args - Arguments to update or create a Turmas.
     * @example
     * // Update or create a Turmas
     * const turmas = await prisma.turmas.upsert({
     *   create: {
     *     // ... data to create a Turmas
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Turmas we want to update
     *   }
     * })
     */
    upsert<T extends TurmasUpsertArgs>(args: SelectSubset<T, TurmasUpsertArgs<ExtArgs>>): Prisma__TurmasClient<$Result.GetResult<Prisma.$TurmasPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Turmas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TurmasCountArgs} args - Arguments to filter Turmas to count.
     * @example
     * // Count the number of Turmas
     * const count = await prisma.turmas.count({
     *   where: {
     *     // ... the filter for the Turmas we want to count
     *   }
     * })
    **/
    count<T extends TurmasCountArgs>(
      args?: Subset<T, TurmasCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TurmasCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Turmas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TurmasAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TurmasAggregateArgs>(args: Subset<T, TurmasAggregateArgs>): Prisma.PrismaPromise<GetTurmasAggregateType<T>>

    /**
     * Group by Turmas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TurmasGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TurmasGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TurmasGroupByArgs['orderBy'] }
        : { orderBy?: TurmasGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TurmasGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTurmasGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Turmas model
   */
  readonly fields: TurmasFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Turmas.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TurmasClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    series<T extends SeriesDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SeriesDefaultArgs<ExtArgs>>): Prisma__SeriesClient<$Result.GetResult<Prisma.$SeriesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    projetos<T extends Turmas$projetosArgs<ExtArgs> = {}>(args?: Subset<T, Turmas$projetosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjetosPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Turmas model
   */
  interface TurmasFieldRefs {
    readonly id_turma: FieldRef<"Turmas", 'Int'>
    readonly id_serie: FieldRef<"Turmas", 'Int'>
    readonly nome_turma: FieldRef<"Turmas", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Turmas findUnique
   */
  export type TurmasFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Turmas
     */
    select?: TurmasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Turmas
     */
    omit?: TurmasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TurmasInclude<ExtArgs> | null
    /**
     * Filter, which Turmas to fetch.
     */
    where: TurmasWhereUniqueInput
  }

  /**
   * Turmas findUniqueOrThrow
   */
  export type TurmasFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Turmas
     */
    select?: TurmasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Turmas
     */
    omit?: TurmasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TurmasInclude<ExtArgs> | null
    /**
     * Filter, which Turmas to fetch.
     */
    where: TurmasWhereUniqueInput
  }

  /**
   * Turmas findFirst
   */
  export type TurmasFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Turmas
     */
    select?: TurmasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Turmas
     */
    omit?: TurmasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TurmasInclude<ExtArgs> | null
    /**
     * Filter, which Turmas to fetch.
     */
    where?: TurmasWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Turmas to fetch.
     */
    orderBy?: TurmasOrderByWithRelationInput | TurmasOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Turmas.
     */
    cursor?: TurmasWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Turmas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Turmas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Turmas.
     */
    distinct?: TurmasScalarFieldEnum | TurmasScalarFieldEnum[]
  }

  /**
   * Turmas findFirstOrThrow
   */
  export type TurmasFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Turmas
     */
    select?: TurmasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Turmas
     */
    omit?: TurmasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TurmasInclude<ExtArgs> | null
    /**
     * Filter, which Turmas to fetch.
     */
    where?: TurmasWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Turmas to fetch.
     */
    orderBy?: TurmasOrderByWithRelationInput | TurmasOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Turmas.
     */
    cursor?: TurmasWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Turmas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Turmas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Turmas.
     */
    distinct?: TurmasScalarFieldEnum | TurmasScalarFieldEnum[]
  }

  /**
   * Turmas findMany
   */
  export type TurmasFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Turmas
     */
    select?: TurmasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Turmas
     */
    omit?: TurmasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TurmasInclude<ExtArgs> | null
    /**
     * Filter, which Turmas to fetch.
     */
    where?: TurmasWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Turmas to fetch.
     */
    orderBy?: TurmasOrderByWithRelationInput | TurmasOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Turmas.
     */
    cursor?: TurmasWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Turmas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Turmas.
     */
    skip?: number
    distinct?: TurmasScalarFieldEnum | TurmasScalarFieldEnum[]
  }

  /**
   * Turmas create
   */
  export type TurmasCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Turmas
     */
    select?: TurmasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Turmas
     */
    omit?: TurmasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TurmasInclude<ExtArgs> | null
    /**
     * The data needed to create a Turmas.
     */
    data: XOR<TurmasCreateInput, TurmasUncheckedCreateInput>
  }

  /**
   * Turmas createMany
   */
  export type TurmasCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Turmas.
     */
    data: TurmasCreateManyInput | TurmasCreateManyInput[]
  }

  /**
   * Turmas createManyAndReturn
   */
  export type TurmasCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Turmas
     */
    select?: TurmasSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Turmas
     */
    omit?: TurmasOmit<ExtArgs> | null
    /**
     * The data used to create many Turmas.
     */
    data: TurmasCreateManyInput | TurmasCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TurmasIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Turmas update
   */
  export type TurmasUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Turmas
     */
    select?: TurmasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Turmas
     */
    omit?: TurmasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TurmasInclude<ExtArgs> | null
    /**
     * The data needed to update a Turmas.
     */
    data: XOR<TurmasUpdateInput, TurmasUncheckedUpdateInput>
    /**
     * Choose, which Turmas to update.
     */
    where: TurmasWhereUniqueInput
  }

  /**
   * Turmas updateMany
   */
  export type TurmasUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Turmas.
     */
    data: XOR<TurmasUpdateManyMutationInput, TurmasUncheckedUpdateManyInput>
    /**
     * Filter which Turmas to update
     */
    where?: TurmasWhereInput
    /**
     * Limit how many Turmas to update.
     */
    limit?: number
  }

  /**
   * Turmas updateManyAndReturn
   */
  export type TurmasUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Turmas
     */
    select?: TurmasSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Turmas
     */
    omit?: TurmasOmit<ExtArgs> | null
    /**
     * The data used to update Turmas.
     */
    data: XOR<TurmasUpdateManyMutationInput, TurmasUncheckedUpdateManyInput>
    /**
     * Filter which Turmas to update
     */
    where?: TurmasWhereInput
    /**
     * Limit how many Turmas to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TurmasIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Turmas upsert
   */
  export type TurmasUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Turmas
     */
    select?: TurmasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Turmas
     */
    omit?: TurmasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TurmasInclude<ExtArgs> | null
    /**
     * The filter to search for the Turmas to update in case it exists.
     */
    where: TurmasWhereUniqueInput
    /**
     * In case the Turmas found by the `where` argument doesn't exist, create a new Turmas with this data.
     */
    create: XOR<TurmasCreateInput, TurmasUncheckedCreateInput>
    /**
     * In case the Turmas was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TurmasUpdateInput, TurmasUncheckedUpdateInput>
  }

  /**
   * Turmas delete
   */
  export type TurmasDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Turmas
     */
    select?: TurmasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Turmas
     */
    omit?: TurmasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TurmasInclude<ExtArgs> | null
    /**
     * Filter which Turmas to delete.
     */
    where: TurmasWhereUniqueInput
  }

  /**
   * Turmas deleteMany
   */
  export type TurmasDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Turmas to delete
     */
    where?: TurmasWhereInput
    /**
     * Limit how many Turmas to delete.
     */
    limit?: number
  }

  /**
   * Turmas.projetos
   */
  export type Turmas$projetosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Projetos
     */
    select?: ProjetosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Projetos
     */
    omit?: ProjetosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjetosInclude<ExtArgs> | null
    where?: ProjetosWhereInput
    orderBy?: ProjetosOrderByWithRelationInput | ProjetosOrderByWithRelationInput[]
    cursor?: ProjetosWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProjetosScalarFieldEnum | ProjetosScalarFieldEnum[]
  }

  /**
   * Turmas without action
   */
  export type TurmasDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Turmas
     */
    select?: TurmasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Turmas
     */
    omit?: TurmasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TurmasInclude<ExtArgs> | null
  }


  /**
   * Model Projetos
   */

  export type AggregateProjetos = {
    _count: ProjetosCountAggregateOutputType | null
    _avg: ProjetosAvgAggregateOutputType | null
    _sum: ProjetosSumAggregateOutputType | null
    _min: ProjetosMinAggregateOutputType | null
    _max: ProjetosMaxAggregateOutputType | null
  }

  export type ProjetosAvgAggregateOutputType = {
    id_projeto: number | null
    id_turma: number | null
  }

  export type ProjetosSumAggregateOutputType = {
    id_projeto: number | null
    id_turma: number | null
  }

  export type ProjetosMinAggregateOutputType = {
    id_projeto: number | null
    id_turma: number | null
    nome_projeto: string | null
  }

  export type ProjetosMaxAggregateOutputType = {
    id_projeto: number | null
    id_turma: number | null
    nome_projeto: string | null
  }

  export type ProjetosCountAggregateOutputType = {
    id_projeto: number
    id_turma: number
    nome_projeto: number
    _all: number
  }


  export type ProjetosAvgAggregateInputType = {
    id_projeto?: true
    id_turma?: true
  }

  export type ProjetosSumAggregateInputType = {
    id_projeto?: true
    id_turma?: true
  }

  export type ProjetosMinAggregateInputType = {
    id_projeto?: true
    id_turma?: true
    nome_projeto?: true
  }

  export type ProjetosMaxAggregateInputType = {
    id_projeto?: true
    id_turma?: true
    nome_projeto?: true
  }

  export type ProjetosCountAggregateInputType = {
    id_projeto?: true
    id_turma?: true
    nome_projeto?: true
    _all?: true
  }

  export type ProjetosAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Projetos to aggregate.
     */
    where?: ProjetosWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Projetos to fetch.
     */
    orderBy?: ProjetosOrderByWithRelationInput | ProjetosOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProjetosWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Projetos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Projetos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Projetos
    **/
    _count?: true | ProjetosCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProjetosAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProjetosSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProjetosMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProjetosMaxAggregateInputType
  }

  export type GetProjetosAggregateType<T extends ProjetosAggregateArgs> = {
        [P in keyof T & keyof AggregateProjetos]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProjetos[P]>
      : GetScalarType<T[P], AggregateProjetos[P]>
  }




  export type ProjetosGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjetosWhereInput
    orderBy?: ProjetosOrderByWithAggregationInput | ProjetosOrderByWithAggregationInput[]
    by: ProjetosScalarFieldEnum[] | ProjetosScalarFieldEnum
    having?: ProjetosScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProjetosCountAggregateInputType | true
    _avg?: ProjetosAvgAggregateInputType
    _sum?: ProjetosSumAggregateInputType
    _min?: ProjetosMinAggregateInputType
    _max?: ProjetosMaxAggregateInputType
  }

  export type ProjetosGroupByOutputType = {
    id_projeto: number
    id_turma: number
    nome_projeto: string
    _count: ProjetosCountAggregateOutputType | null
    _avg: ProjetosAvgAggregateOutputType | null
    _sum: ProjetosSumAggregateOutputType | null
    _min: ProjetosMinAggregateOutputType | null
    _max: ProjetosMaxAggregateOutputType | null
  }

  type GetProjetosGroupByPayload<T extends ProjetosGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProjetosGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProjetosGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProjetosGroupByOutputType[P]>
            : GetScalarType<T[P], ProjetosGroupByOutputType[P]>
        }
      >
    >


  export type ProjetosSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_projeto?: boolean
    id_turma?: boolean
    nome_projeto?: boolean
    turma?: boolean | TurmasDefaultArgs<ExtArgs>
    votos?: boolean | Projetos$votosArgs<ExtArgs>
    _count?: boolean | ProjetosCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projetos"]>

  export type ProjetosSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_projeto?: boolean
    id_turma?: boolean
    nome_projeto?: boolean
    turma?: boolean | TurmasDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projetos"]>

  export type ProjetosSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_projeto?: boolean
    id_turma?: boolean
    nome_projeto?: boolean
    turma?: boolean | TurmasDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projetos"]>

  export type ProjetosSelectScalar = {
    id_projeto?: boolean
    id_turma?: boolean
    nome_projeto?: boolean
  }

  export type ProjetosOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id_projeto" | "id_turma" | "nome_projeto", ExtArgs["result"]["projetos"]>
  export type ProjetosInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    turma?: boolean | TurmasDefaultArgs<ExtArgs>
    votos?: boolean | Projetos$votosArgs<ExtArgs>
    _count?: boolean | ProjetosCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ProjetosIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    turma?: boolean | TurmasDefaultArgs<ExtArgs>
  }
  export type ProjetosIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    turma?: boolean | TurmasDefaultArgs<ExtArgs>
  }

  export type $ProjetosPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Projetos"
    objects: {
      turma: Prisma.$TurmasPayload<ExtArgs>
      votos: Prisma.$VotosPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id_projeto: number
      id_turma: number
      nome_projeto: string
    }, ExtArgs["result"]["projetos"]>
    composites: {}
  }

  type ProjetosGetPayload<S extends boolean | null | undefined | ProjetosDefaultArgs> = $Result.GetResult<Prisma.$ProjetosPayload, S>

  type ProjetosCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProjetosFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProjetosCountAggregateInputType | true
    }

  export interface ProjetosDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Projetos'], meta: { name: 'Projetos' } }
    /**
     * Find zero or one Projetos that matches the filter.
     * @param {ProjetosFindUniqueArgs} args - Arguments to find a Projetos
     * @example
     * // Get one Projetos
     * const projetos = await prisma.projetos.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProjetosFindUniqueArgs>(args: SelectSubset<T, ProjetosFindUniqueArgs<ExtArgs>>): Prisma__ProjetosClient<$Result.GetResult<Prisma.$ProjetosPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Projetos that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProjetosFindUniqueOrThrowArgs} args - Arguments to find a Projetos
     * @example
     * // Get one Projetos
     * const projetos = await prisma.projetos.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProjetosFindUniqueOrThrowArgs>(args: SelectSubset<T, ProjetosFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProjetosClient<$Result.GetResult<Prisma.$ProjetosPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Projetos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjetosFindFirstArgs} args - Arguments to find a Projetos
     * @example
     * // Get one Projetos
     * const projetos = await prisma.projetos.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProjetosFindFirstArgs>(args?: SelectSubset<T, ProjetosFindFirstArgs<ExtArgs>>): Prisma__ProjetosClient<$Result.GetResult<Prisma.$ProjetosPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Projetos that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjetosFindFirstOrThrowArgs} args - Arguments to find a Projetos
     * @example
     * // Get one Projetos
     * const projetos = await prisma.projetos.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProjetosFindFirstOrThrowArgs>(args?: SelectSubset<T, ProjetosFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProjetosClient<$Result.GetResult<Prisma.$ProjetosPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Projetos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjetosFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Projetos
     * const projetos = await prisma.projetos.findMany()
     * 
     * // Get first 10 Projetos
     * const projetos = await prisma.projetos.findMany({ take: 10 })
     * 
     * // Only select the `id_projeto`
     * const projetosWithId_projetoOnly = await prisma.projetos.findMany({ select: { id_projeto: true } })
     * 
     */
    findMany<T extends ProjetosFindManyArgs>(args?: SelectSubset<T, ProjetosFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjetosPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Projetos.
     * @param {ProjetosCreateArgs} args - Arguments to create a Projetos.
     * @example
     * // Create one Projetos
     * const Projetos = await prisma.projetos.create({
     *   data: {
     *     // ... data to create a Projetos
     *   }
     * })
     * 
     */
    create<T extends ProjetosCreateArgs>(args: SelectSubset<T, ProjetosCreateArgs<ExtArgs>>): Prisma__ProjetosClient<$Result.GetResult<Prisma.$ProjetosPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Projetos.
     * @param {ProjetosCreateManyArgs} args - Arguments to create many Projetos.
     * @example
     * // Create many Projetos
     * const projetos = await prisma.projetos.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProjetosCreateManyArgs>(args?: SelectSubset<T, ProjetosCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Projetos and returns the data saved in the database.
     * @param {ProjetosCreateManyAndReturnArgs} args - Arguments to create many Projetos.
     * @example
     * // Create many Projetos
     * const projetos = await prisma.projetos.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Projetos and only return the `id_projeto`
     * const projetosWithId_projetoOnly = await prisma.projetos.createManyAndReturn({
     *   select: { id_projeto: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProjetosCreateManyAndReturnArgs>(args?: SelectSubset<T, ProjetosCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjetosPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Projetos.
     * @param {ProjetosDeleteArgs} args - Arguments to delete one Projetos.
     * @example
     * // Delete one Projetos
     * const Projetos = await prisma.projetos.delete({
     *   where: {
     *     // ... filter to delete one Projetos
     *   }
     * })
     * 
     */
    delete<T extends ProjetosDeleteArgs>(args: SelectSubset<T, ProjetosDeleteArgs<ExtArgs>>): Prisma__ProjetosClient<$Result.GetResult<Prisma.$ProjetosPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Projetos.
     * @param {ProjetosUpdateArgs} args - Arguments to update one Projetos.
     * @example
     * // Update one Projetos
     * const projetos = await prisma.projetos.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProjetosUpdateArgs>(args: SelectSubset<T, ProjetosUpdateArgs<ExtArgs>>): Prisma__ProjetosClient<$Result.GetResult<Prisma.$ProjetosPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Projetos.
     * @param {ProjetosDeleteManyArgs} args - Arguments to filter Projetos to delete.
     * @example
     * // Delete a few Projetos
     * const { count } = await prisma.projetos.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProjetosDeleteManyArgs>(args?: SelectSubset<T, ProjetosDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Projetos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjetosUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Projetos
     * const projetos = await prisma.projetos.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProjetosUpdateManyArgs>(args: SelectSubset<T, ProjetosUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Projetos and returns the data updated in the database.
     * @param {ProjetosUpdateManyAndReturnArgs} args - Arguments to update many Projetos.
     * @example
     * // Update many Projetos
     * const projetos = await prisma.projetos.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Projetos and only return the `id_projeto`
     * const projetosWithId_projetoOnly = await prisma.projetos.updateManyAndReturn({
     *   select: { id_projeto: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProjetosUpdateManyAndReturnArgs>(args: SelectSubset<T, ProjetosUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjetosPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Projetos.
     * @param {ProjetosUpsertArgs} args - Arguments to update or create a Projetos.
     * @example
     * // Update or create a Projetos
     * const projetos = await prisma.projetos.upsert({
     *   create: {
     *     // ... data to create a Projetos
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Projetos we want to update
     *   }
     * })
     */
    upsert<T extends ProjetosUpsertArgs>(args: SelectSubset<T, ProjetosUpsertArgs<ExtArgs>>): Prisma__ProjetosClient<$Result.GetResult<Prisma.$ProjetosPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Projetos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjetosCountArgs} args - Arguments to filter Projetos to count.
     * @example
     * // Count the number of Projetos
     * const count = await prisma.projetos.count({
     *   where: {
     *     // ... the filter for the Projetos we want to count
     *   }
     * })
    **/
    count<T extends ProjetosCountArgs>(
      args?: Subset<T, ProjetosCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProjetosCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Projetos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjetosAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProjetosAggregateArgs>(args: Subset<T, ProjetosAggregateArgs>): Prisma.PrismaPromise<GetProjetosAggregateType<T>>

    /**
     * Group by Projetos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjetosGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProjetosGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProjetosGroupByArgs['orderBy'] }
        : { orderBy?: ProjetosGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProjetosGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProjetosGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Projetos model
   */
  readonly fields: ProjetosFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Projetos.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProjetosClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    turma<T extends TurmasDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TurmasDefaultArgs<ExtArgs>>): Prisma__TurmasClient<$Result.GetResult<Prisma.$TurmasPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    votos<T extends Projetos$votosArgs<ExtArgs> = {}>(args?: Subset<T, Projetos$votosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VotosPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Projetos model
   */
  interface ProjetosFieldRefs {
    readonly id_projeto: FieldRef<"Projetos", 'Int'>
    readonly id_turma: FieldRef<"Projetos", 'Int'>
    readonly nome_projeto: FieldRef<"Projetos", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Projetos findUnique
   */
  export type ProjetosFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Projetos
     */
    select?: ProjetosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Projetos
     */
    omit?: ProjetosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjetosInclude<ExtArgs> | null
    /**
     * Filter, which Projetos to fetch.
     */
    where: ProjetosWhereUniqueInput
  }

  /**
   * Projetos findUniqueOrThrow
   */
  export type ProjetosFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Projetos
     */
    select?: ProjetosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Projetos
     */
    omit?: ProjetosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjetosInclude<ExtArgs> | null
    /**
     * Filter, which Projetos to fetch.
     */
    where: ProjetosWhereUniqueInput
  }

  /**
   * Projetos findFirst
   */
  export type ProjetosFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Projetos
     */
    select?: ProjetosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Projetos
     */
    omit?: ProjetosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjetosInclude<ExtArgs> | null
    /**
     * Filter, which Projetos to fetch.
     */
    where?: ProjetosWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Projetos to fetch.
     */
    orderBy?: ProjetosOrderByWithRelationInput | ProjetosOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Projetos.
     */
    cursor?: ProjetosWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Projetos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Projetos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Projetos.
     */
    distinct?: ProjetosScalarFieldEnum | ProjetosScalarFieldEnum[]
  }

  /**
   * Projetos findFirstOrThrow
   */
  export type ProjetosFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Projetos
     */
    select?: ProjetosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Projetos
     */
    omit?: ProjetosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjetosInclude<ExtArgs> | null
    /**
     * Filter, which Projetos to fetch.
     */
    where?: ProjetosWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Projetos to fetch.
     */
    orderBy?: ProjetosOrderByWithRelationInput | ProjetosOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Projetos.
     */
    cursor?: ProjetosWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Projetos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Projetos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Projetos.
     */
    distinct?: ProjetosScalarFieldEnum | ProjetosScalarFieldEnum[]
  }

  /**
   * Projetos findMany
   */
  export type ProjetosFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Projetos
     */
    select?: ProjetosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Projetos
     */
    omit?: ProjetosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjetosInclude<ExtArgs> | null
    /**
     * Filter, which Projetos to fetch.
     */
    where?: ProjetosWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Projetos to fetch.
     */
    orderBy?: ProjetosOrderByWithRelationInput | ProjetosOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Projetos.
     */
    cursor?: ProjetosWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Projetos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Projetos.
     */
    skip?: number
    distinct?: ProjetosScalarFieldEnum | ProjetosScalarFieldEnum[]
  }

  /**
   * Projetos create
   */
  export type ProjetosCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Projetos
     */
    select?: ProjetosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Projetos
     */
    omit?: ProjetosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjetosInclude<ExtArgs> | null
    /**
     * The data needed to create a Projetos.
     */
    data: XOR<ProjetosCreateInput, ProjetosUncheckedCreateInput>
  }

  /**
   * Projetos createMany
   */
  export type ProjetosCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Projetos.
     */
    data: ProjetosCreateManyInput | ProjetosCreateManyInput[]
  }

  /**
   * Projetos createManyAndReturn
   */
  export type ProjetosCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Projetos
     */
    select?: ProjetosSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Projetos
     */
    omit?: ProjetosOmit<ExtArgs> | null
    /**
     * The data used to create many Projetos.
     */
    data: ProjetosCreateManyInput | ProjetosCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjetosIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Projetos update
   */
  export type ProjetosUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Projetos
     */
    select?: ProjetosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Projetos
     */
    omit?: ProjetosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjetosInclude<ExtArgs> | null
    /**
     * The data needed to update a Projetos.
     */
    data: XOR<ProjetosUpdateInput, ProjetosUncheckedUpdateInput>
    /**
     * Choose, which Projetos to update.
     */
    where: ProjetosWhereUniqueInput
  }

  /**
   * Projetos updateMany
   */
  export type ProjetosUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Projetos.
     */
    data: XOR<ProjetosUpdateManyMutationInput, ProjetosUncheckedUpdateManyInput>
    /**
     * Filter which Projetos to update
     */
    where?: ProjetosWhereInput
    /**
     * Limit how many Projetos to update.
     */
    limit?: number
  }

  /**
   * Projetos updateManyAndReturn
   */
  export type ProjetosUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Projetos
     */
    select?: ProjetosSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Projetos
     */
    omit?: ProjetosOmit<ExtArgs> | null
    /**
     * The data used to update Projetos.
     */
    data: XOR<ProjetosUpdateManyMutationInput, ProjetosUncheckedUpdateManyInput>
    /**
     * Filter which Projetos to update
     */
    where?: ProjetosWhereInput
    /**
     * Limit how many Projetos to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjetosIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Projetos upsert
   */
  export type ProjetosUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Projetos
     */
    select?: ProjetosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Projetos
     */
    omit?: ProjetosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjetosInclude<ExtArgs> | null
    /**
     * The filter to search for the Projetos to update in case it exists.
     */
    where: ProjetosWhereUniqueInput
    /**
     * In case the Projetos found by the `where` argument doesn't exist, create a new Projetos with this data.
     */
    create: XOR<ProjetosCreateInput, ProjetosUncheckedCreateInput>
    /**
     * In case the Projetos was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProjetosUpdateInput, ProjetosUncheckedUpdateInput>
  }

  /**
   * Projetos delete
   */
  export type ProjetosDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Projetos
     */
    select?: ProjetosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Projetos
     */
    omit?: ProjetosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjetosInclude<ExtArgs> | null
    /**
     * Filter which Projetos to delete.
     */
    where: ProjetosWhereUniqueInput
  }

  /**
   * Projetos deleteMany
   */
  export type ProjetosDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Projetos to delete
     */
    where?: ProjetosWhereInput
    /**
     * Limit how many Projetos to delete.
     */
    limit?: number
  }

  /**
   * Projetos.votos
   */
  export type Projetos$votosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Votos
     */
    select?: VotosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Votos
     */
    omit?: VotosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotosInclude<ExtArgs> | null
    where?: VotosWhereInput
    orderBy?: VotosOrderByWithRelationInput | VotosOrderByWithRelationInput[]
    cursor?: VotosWhereUniqueInput
    take?: number
    skip?: number
    distinct?: VotosScalarFieldEnum | VotosScalarFieldEnum[]
  }

  /**
   * Projetos without action
   */
  export type ProjetosDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Projetos
     */
    select?: ProjetosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Projetos
     */
    omit?: ProjetosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjetosInclude<ExtArgs> | null
  }


  /**
   * Model Votos
   */

  export type AggregateVotos = {
    _count: VotosCountAggregateOutputType | null
    _avg: VotosAvgAggregateOutputType | null
    _sum: VotosSumAggregateOutputType | null
    _min: VotosMinAggregateOutputType | null
    _max: VotosMaxAggregateOutputType | null
  }

  export type VotosAvgAggregateOutputType = {
    id_voto: number | null
    id_projeto: number | null
  }

  export type VotosSumAggregateOutputType = {
    id_voto: number | null
    id_projeto: number | null
  }

  export type VotosMinAggregateOutputType = {
    id_voto: number | null
    id_projeto: number | null
  }

  export type VotosMaxAggregateOutputType = {
    id_voto: number | null
    id_projeto: number | null
  }

  export type VotosCountAggregateOutputType = {
    id_voto: number
    id_projeto: number
    _all: number
  }


  export type VotosAvgAggregateInputType = {
    id_voto?: true
    id_projeto?: true
  }

  export type VotosSumAggregateInputType = {
    id_voto?: true
    id_projeto?: true
  }

  export type VotosMinAggregateInputType = {
    id_voto?: true
    id_projeto?: true
  }

  export type VotosMaxAggregateInputType = {
    id_voto?: true
    id_projeto?: true
  }

  export type VotosCountAggregateInputType = {
    id_voto?: true
    id_projeto?: true
    _all?: true
  }

  export type VotosAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Votos to aggregate.
     */
    where?: VotosWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Votos to fetch.
     */
    orderBy?: VotosOrderByWithRelationInput | VotosOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VotosWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Votos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Votos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Votos
    **/
    _count?: true | VotosCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: VotosAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: VotosSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VotosMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VotosMaxAggregateInputType
  }

  export type GetVotosAggregateType<T extends VotosAggregateArgs> = {
        [P in keyof T & keyof AggregateVotos]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVotos[P]>
      : GetScalarType<T[P], AggregateVotos[P]>
  }




  export type VotosGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VotosWhereInput
    orderBy?: VotosOrderByWithAggregationInput | VotosOrderByWithAggregationInput[]
    by: VotosScalarFieldEnum[] | VotosScalarFieldEnum
    having?: VotosScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VotosCountAggregateInputType | true
    _avg?: VotosAvgAggregateInputType
    _sum?: VotosSumAggregateInputType
    _min?: VotosMinAggregateInputType
    _max?: VotosMaxAggregateInputType
  }

  export type VotosGroupByOutputType = {
    id_voto: number
    id_projeto: number
    _count: VotosCountAggregateOutputType | null
    _avg: VotosAvgAggregateOutputType | null
    _sum: VotosSumAggregateOutputType | null
    _min: VotosMinAggregateOutputType | null
    _max: VotosMaxAggregateOutputType | null
  }

  type GetVotosGroupByPayload<T extends VotosGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VotosGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VotosGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VotosGroupByOutputType[P]>
            : GetScalarType<T[P], VotosGroupByOutputType[P]>
        }
      >
    >


  export type VotosSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_voto?: boolean
    id_projeto?: boolean
    projeto?: boolean | ProjetosDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["votos"]>

  export type VotosSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_voto?: boolean
    id_projeto?: boolean
    projeto?: boolean | ProjetosDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["votos"]>

  export type VotosSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_voto?: boolean
    id_projeto?: boolean
    projeto?: boolean | ProjetosDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["votos"]>

  export type VotosSelectScalar = {
    id_voto?: boolean
    id_projeto?: boolean
  }

  export type VotosOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id_voto" | "id_projeto", ExtArgs["result"]["votos"]>
  export type VotosInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    projeto?: boolean | ProjetosDefaultArgs<ExtArgs>
  }
  export type VotosIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    projeto?: boolean | ProjetosDefaultArgs<ExtArgs>
  }
  export type VotosIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    projeto?: boolean | ProjetosDefaultArgs<ExtArgs>
  }

  export type $VotosPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Votos"
    objects: {
      projeto: Prisma.$ProjetosPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id_voto: number
      id_projeto: number
    }, ExtArgs["result"]["votos"]>
    composites: {}
  }

  type VotosGetPayload<S extends boolean | null | undefined | VotosDefaultArgs> = $Result.GetResult<Prisma.$VotosPayload, S>

  type VotosCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<VotosFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: VotosCountAggregateInputType | true
    }

  export interface VotosDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Votos'], meta: { name: 'Votos' } }
    /**
     * Find zero or one Votos that matches the filter.
     * @param {VotosFindUniqueArgs} args - Arguments to find a Votos
     * @example
     * // Get one Votos
     * const votos = await prisma.votos.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VotosFindUniqueArgs>(args: SelectSubset<T, VotosFindUniqueArgs<ExtArgs>>): Prisma__VotosClient<$Result.GetResult<Prisma.$VotosPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Votos that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {VotosFindUniqueOrThrowArgs} args - Arguments to find a Votos
     * @example
     * // Get one Votos
     * const votos = await prisma.votos.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VotosFindUniqueOrThrowArgs>(args: SelectSubset<T, VotosFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VotosClient<$Result.GetResult<Prisma.$VotosPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Votos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotosFindFirstArgs} args - Arguments to find a Votos
     * @example
     * // Get one Votos
     * const votos = await prisma.votos.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VotosFindFirstArgs>(args?: SelectSubset<T, VotosFindFirstArgs<ExtArgs>>): Prisma__VotosClient<$Result.GetResult<Prisma.$VotosPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Votos that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotosFindFirstOrThrowArgs} args - Arguments to find a Votos
     * @example
     * // Get one Votos
     * const votos = await prisma.votos.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VotosFindFirstOrThrowArgs>(args?: SelectSubset<T, VotosFindFirstOrThrowArgs<ExtArgs>>): Prisma__VotosClient<$Result.GetResult<Prisma.$VotosPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Votos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotosFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Votos
     * const votos = await prisma.votos.findMany()
     * 
     * // Get first 10 Votos
     * const votos = await prisma.votos.findMany({ take: 10 })
     * 
     * // Only select the `id_voto`
     * const votosWithId_votoOnly = await prisma.votos.findMany({ select: { id_voto: true } })
     * 
     */
    findMany<T extends VotosFindManyArgs>(args?: SelectSubset<T, VotosFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VotosPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Votos.
     * @param {VotosCreateArgs} args - Arguments to create a Votos.
     * @example
     * // Create one Votos
     * const Votos = await prisma.votos.create({
     *   data: {
     *     // ... data to create a Votos
     *   }
     * })
     * 
     */
    create<T extends VotosCreateArgs>(args: SelectSubset<T, VotosCreateArgs<ExtArgs>>): Prisma__VotosClient<$Result.GetResult<Prisma.$VotosPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Votos.
     * @param {VotosCreateManyArgs} args - Arguments to create many Votos.
     * @example
     * // Create many Votos
     * const votos = await prisma.votos.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VotosCreateManyArgs>(args?: SelectSubset<T, VotosCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Votos and returns the data saved in the database.
     * @param {VotosCreateManyAndReturnArgs} args - Arguments to create many Votos.
     * @example
     * // Create many Votos
     * const votos = await prisma.votos.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Votos and only return the `id_voto`
     * const votosWithId_votoOnly = await prisma.votos.createManyAndReturn({
     *   select: { id_voto: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VotosCreateManyAndReturnArgs>(args?: SelectSubset<T, VotosCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VotosPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Votos.
     * @param {VotosDeleteArgs} args - Arguments to delete one Votos.
     * @example
     * // Delete one Votos
     * const Votos = await prisma.votos.delete({
     *   where: {
     *     // ... filter to delete one Votos
     *   }
     * })
     * 
     */
    delete<T extends VotosDeleteArgs>(args: SelectSubset<T, VotosDeleteArgs<ExtArgs>>): Prisma__VotosClient<$Result.GetResult<Prisma.$VotosPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Votos.
     * @param {VotosUpdateArgs} args - Arguments to update one Votos.
     * @example
     * // Update one Votos
     * const votos = await prisma.votos.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VotosUpdateArgs>(args: SelectSubset<T, VotosUpdateArgs<ExtArgs>>): Prisma__VotosClient<$Result.GetResult<Prisma.$VotosPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Votos.
     * @param {VotosDeleteManyArgs} args - Arguments to filter Votos to delete.
     * @example
     * // Delete a few Votos
     * const { count } = await prisma.votos.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VotosDeleteManyArgs>(args?: SelectSubset<T, VotosDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Votos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotosUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Votos
     * const votos = await prisma.votos.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VotosUpdateManyArgs>(args: SelectSubset<T, VotosUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Votos and returns the data updated in the database.
     * @param {VotosUpdateManyAndReturnArgs} args - Arguments to update many Votos.
     * @example
     * // Update many Votos
     * const votos = await prisma.votos.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Votos and only return the `id_voto`
     * const votosWithId_votoOnly = await prisma.votos.updateManyAndReturn({
     *   select: { id_voto: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends VotosUpdateManyAndReturnArgs>(args: SelectSubset<T, VotosUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VotosPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Votos.
     * @param {VotosUpsertArgs} args - Arguments to update or create a Votos.
     * @example
     * // Update or create a Votos
     * const votos = await prisma.votos.upsert({
     *   create: {
     *     // ... data to create a Votos
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Votos we want to update
     *   }
     * })
     */
    upsert<T extends VotosUpsertArgs>(args: SelectSubset<T, VotosUpsertArgs<ExtArgs>>): Prisma__VotosClient<$Result.GetResult<Prisma.$VotosPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Votos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotosCountArgs} args - Arguments to filter Votos to count.
     * @example
     * // Count the number of Votos
     * const count = await prisma.votos.count({
     *   where: {
     *     // ... the filter for the Votos we want to count
     *   }
     * })
    **/
    count<T extends VotosCountArgs>(
      args?: Subset<T, VotosCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VotosCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Votos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotosAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends VotosAggregateArgs>(args: Subset<T, VotosAggregateArgs>): Prisma.PrismaPromise<GetVotosAggregateType<T>>

    /**
     * Group by Votos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotosGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends VotosGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VotosGroupByArgs['orderBy'] }
        : { orderBy?: VotosGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, VotosGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVotosGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Votos model
   */
  readonly fields: VotosFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Votos.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VotosClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    projeto<T extends ProjetosDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProjetosDefaultArgs<ExtArgs>>): Prisma__ProjetosClient<$Result.GetResult<Prisma.$ProjetosPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Votos model
   */
  interface VotosFieldRefs {
    readonly id_voto: FieldRef<"Votos", 'Int'>
    readonly id_projeto: FieldRef<"Votos", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Votos findUnique
   */
  export type VotosFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Votos
     */
    select?: VotosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Votos
     */
    omit?: VotosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotosInclude<ExtArgs> | null
    /**
     * Filter, which Votos to fetch.
     */
    where: VotosWhereUniqueInput
  }

  /**
   * Votos findUniqueOrThrow
   */
  export type VotosFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Votos
     */
    select?: VotosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Votos
     */
    omit?: VotosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotosInclude<ExtArgs> | null
    /**
     * Filter, which Votos to fetch.
     */
    where: VotosWhereUniqueInput
  }

  /**
   * Votos findFirst
   */
  export type VotosFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Votos
     */
    select?: VotosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Votos
     */
    omit?: VotosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotosInclude<ExtArgs> | null
    /**
     * Filter, which Votos to fetch.
     */
    where?: VotosWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Votos to fetch.
     */
    orderBy?: VotosOrderByWithRelationInput | VotosOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Votos.
     */
    cursor?: VotosWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Votos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Votos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Votos.
     */
    distinct?: VotosScalarFieldEnum | VotosScalarFieldEnum[]
  }

  /**
   * Votos findFirstOrThrow
   */
  export type VotosFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Votos
     */
    select?: VotosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Votos
     */
    omit?: VotosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotosInclude<ExtArgs> | null
    /**
     * Filter, which Votos to fetch.
     */
    where?: VotosWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Votos to fetch.
     */
    orderBy?: VotosOrderByWithRelationInput | VotosOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Votos.
     */
    cursor?: VotosWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Votos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Votos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Votos.
     */
    distinct?: VotosScalarFieldEnum | VotosScalarFieldEnum[]
  }

  /**
   * Votos findMany
   */
  export type VotosFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Votos
     */
    select?: VotosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Votos
     */
    omit?: VotosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotosInclude<ExtArgs> | null
    /**
     * Filter, which Votos to fetch.
     */
    where?: VotosWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Votos to fetch.
     */
    orderBy?: VotosOrderByWithRelationInput | VotosOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Votos.
     */
    cursor?: VotosWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Votos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Votos.
     */
    skip?: number
    distinct?: VotosScalarFieldEnum | VotosScalarFieldEnum[]
  }

  /**
   * Votos create
   */
  export type VotosCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Votos
     */
    select?: VotosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Votos
     */
    omit?: VotosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotosInclude<ExtArgs> | null
    /**
     * The data needed to create a Votos.
     */
    data: XOR<VotosCreateInput, VotosUncheckedCreateInput>
  }

  /**
   * Votos createMany
   */
  export type VotosCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Votos.
     */
    data: VotosCreateManyInput | VotosCreateManyInput[]
  }

  /**
   * Votos createManyAndReturn
   */
  export type VotosCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Votos
     */
    select?: VotosSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Votos
     */
    omit?: VotosOmit<ExtArgs> | null
    /**
     * The data used to create many Votos.
     */
    data: VotosCreateManyInput | VotosCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotosIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Votos update
   */
  export type VotosUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Votos
     */
    select?: VotosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Votos
     */
    omit?: VotosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotosInclude<ExtArgs> | null
    /**
     * The data needed to update a Votos.
     */
    data: XOR<VotosUpdateInput, VotosUncheckedUpdateInput>
    /**
     * Choose, which Votos to update.
     */
    where: VotosWhereUniqueInput
  }

  /**
   * Votos updateMany
   */
  export type VotosUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Votos.
     */
    data: XOR<VotosUpdateManyMutationInput, VotosUncheckedUpdateManyInput>
    /**
     * Filter which Votos to update
     */
    where?: VotosWhereInput
    /**
     * Limit how many Votos to update.
     */
    limit?: number
  }

  /**
   * Votos updateManyAndReturn
   */
  export type VotosUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Votos
     */
    select?: VotosSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Votos
     */
    omit?: VotosOmit<ExtArgs> | null
    /**
     * The data used to update Votos.
     */
    data: XOR<VotosUpdateManyMutationInput, VotosUncheckedUpdateManyInput>
    /**
     * Filter which Votos to update
     */
    where?: VotosWhereInput
    /**
     * Limit how many Votos to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotosIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Votos upsert
   */
  export type VotosUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Votos
     */
    select?: VotosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Votos
     */
    omit?: VotosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotosInclude<ExtArgs> | null
    /**
     * The filter to search for the Votos to update in case it exists.
     */
    where: VotosWhereUniqueInput
    /**
     * In case the Votos found by the `where` argument doesn't exist, create a new Votos with this data.
     */
    create: XOR<VotosCreateInput, VotosUncheckedCreateInput>
    /**
     * In case the Votos was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VotosUpdateInput, VotosUncheckedUpdateInput>
  }

  /**
   * Votos delete
   */
  export type VotosDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Votos
     */
    select?: VotosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Votos
     */
    omit?: VotosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotosInclude<ExtArgs> | null
    /**
     * Filter which Votos to delete.
     */
    where: VotosWhereUniqueInput
  }

  /**
   * Votos deleteMany
   */
  export type VotosDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Votos to delete
     */
    where?: VotosWhereInput
    /**
     * Limit how many Votos to delete.
     */
    limit?: number
  }

  /**
   * Votos without action
   */
  export type VotosDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Votos
     */
    select?: VotosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Votos
     */
    omit?: VotosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotosInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const SeriesScalarFieldEnum: {
    id_serie: 'id_serie',
    nome_serie: 'nome_serie'
  };

  export type SeriesScalarFieldEnum = (typeof SeriesScalarFieldEnum)[keyof typeof SeriesScalarFieldEnum]


  export const TurmasScalarFieldEnum: {
    id_turma: 'id_turma',
    id_serie: 'id_serie',
    nome_turma: 'nome_turma'
  };

  export type TurmasScalarFieldEnum = (typeof TurmasScalarFieldEnum)[keyof typeof TurmasScalarFieldEnum]


  export const ProjetosScalarFieldEnum: {
    id_projeto: 'id_projeto',
    id_turma: 'id_turma',
    nome_projeto: 'nome_projeto'
  };

  export type ProjetosScalarFieldEnum = (typeof ProjetosScalarFieldEnum)[keyof typeof ProjetosScalarFieldEnum]


  export const VotosScalarFieldEnum: {
    id_voto: 'id_voto',
    id_projeto: 'id_projeto'
  };

  export type VotosScalarFieldEnum = (typeof VotosScalarFieldEnum)[keyof typeof VotosScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type SeriesWhereInput = {
    AND?: SeriesWhereInput | SeriesWhereInput[]
    OR?: SeriesWhereInput[]
    NOT?: SeriesWhereInput | SeriesWhereInput[]
    id_serie?: IntFilter<"Series"> | number
    nome_serie?: StringFilter<"Series"> | string
    turmas?: TurmasListRelationFilter
  }

  export type SeriesOrderByWithRelationInput = {
    id_serie?: SortOrder
    nome_serie?: SortOrder
    turmas?: TurmasOrderByRelationAggregateInput
  }

  export type SeriesWhereUniqueInput = Prisma.AtLeast<{
    id_serie?: number
    nome_serie?: string
    AND?: SeriesWhereInput | SeriesWhereInput[]
    OR?: SeriesWhereInput[]
    NOT?: SeriesWhereInput | SeriesWhereInput[]
    turmas?: TurmasListRelationFilter
  }, "id_serie" | "nome_serie">

  export type SeriesOrderByWithAggregationInput = {
    id_serie?: SortOrder
    nome_serie?: SortOrder
    _count?: SeriesCountOrderByAggregateInput
    _avg?: SeriesAvgOrderByAggregateInput
    _max?: SeriesMaxOrderByAggregateInput
    _min?: SeriesMinOrderByAggregateInput
    _sum?: SeriesSumOrderByAggregateInput
  }

  export type SeriesScalarWhereWithAggregatesInput = {
    AND?: SeriesScalarWhereWithAggregatesInput | SeriesScalarWhereWithAggregatesInput[]
    OR?: SeriesScalarWhereWithAggregatesInput[]
    NOT?: SeriesScalarWhereWithAggregatesInput | SeriesScalarWhereWithAggregatesInput[]
    id_serie?: IntWithAggregatesFilter<"Series"> | number
    nome_serie?: StringWithAggregatesFilter<"Series"> | string
  }

  export type TurmasWhereInput = {
    AND?: TurmasWhereInput | TurmasWhereInput[]
    OR?: TurmasWhereInput[]
    NOT?: TurmasWhereInput | TurmasWhereInput[]
    id_turma?: IntFilter<"Turmas"> | number
    id_serie?: IntFilter<"Turmas"> | number
    nome_turma?: StringFilter<"Turmas"> | string
    series?: XOR<SeriesScalarRelationFilter, SeriesWhereInput>
    projetos?: ProjetosListRelationFilter
  }

  export type TurmasOrderByWithRelationInput = {
    id_turma?: SortOrder
    id_serie?: SortOrder
    nome_turma?: SortOrder
    series?: SeriesOrderByWithRelationInput
    projetos?: ProjetosOrderByRelationAggregateInput
  }

  export type TurmasWhereUniqueInput = Prisma.AtLeast<{
    id_turma?: number
    id_serie_nome_turma?: TurmasId_serieNome_turmaCompoundUniqueInput
    AND?: TurmasWhereInput | TurmasWhereInput[]
    OR?: TurmasWhereInput[]
    NOT?: TurmasWhereInput | TurmasWhereInput[]
    id_serie?: IntFilter<"Turmas"> | number
    nome_turma?: StringFilter<"Turmas"> | string
    series?: XOR<SeriesScalarRelationFilter, SeriesWhereInput>
    projetos?: ProjetosListRelationFilter
  }, "id_turma" | "id_serie_nome_turma">

  export type TurmasOrderByWithAggregationInput = {
    id_turma?: SortOrder
    id_serie?: SortOrder
    nome_turma?: SortOrder
    _count?: TurmasCountOrderByAggregateInput
    _avg?: TurmasAvgOrderByAggregateInput
    _max?: TurmasMaxOrderByAggregateInput
    _min?: TurmasMinOrderByAggregateInput
    _sum?: TurmasSumOrderByAggregateInput
  }

  export type TurmasScalarWhereWithAggregatesInput = {
    AND?: TurmasScalarWhereWithAggregatesInput | TurmasScalarWhereWithAggregatesInput[]
    OR?: TurmasScalarWhereWithAggregatesInput[]
    NOT?: TurmasScalarWhereWithAggregatesInput | TurmasScalarWhereWithAggregatesInput[]
    id_turma?: IntWithAggregatesFilter<"Turmas"> | number
    id_serie?: IntWithAggregatesFilter<"Turmas"> | number
    nome_turma?: StringWithAggregatesFilter<"Turmas"> | string
  }

  export type ProjetosWhereInput = {
    AND?: ProjetosWhereInput | ProjetosWhereInput[]
    OR?: ProjetosWhereInput[]
    NOT?: ProjetosWhereInput | ProjetosWhereInput[]
    id_projeto?: IntFilter<"Projetos"> | number
    id_turma?: IntFilter<"Projetos"> | number
    nome_projeto?: StringFilter<"Projetos"> | string
    turma?: XOR<TurmasScalarRelationFilter, TurmasWhereInput>
    votos?: VotosListRelationFilter
  }

  export type ProjetosOrderByWithRelationInput = {
    id_projeto?: SortOrder
    id_turma?: SortOrder
    nome_projeto?: SortOrder
    turma?: TurmasOrderByWithRelationInput
    votos?: VotosOrderByRelationAggregateInput
  }

  export type ProjetosWhereUniqueInput = Prisma.AtLeast<{
    id_projeto?: number
    id_turma_nome_projeto?: ProjetosId_turmaNome_projetoCompoundUniqueInput
    AND?: ProjetosWhereInput | ProjetosWhereInput[]
    OR?: ProjetosWhereInput[]
    NOT?: ProjetosWhereInput | ProjetosWhereInput[]
    id_turma?: IntFilter<"Projetos"> | number
    nome_projeto?: StringFilter<"Projetos"> | string
    turma?: XOR<TurmasScalarRelationFilter, TurmasWhereInput>
    votos?: VotosListRelationFilter
  }, "id_projeto" | "id_turma_nome_projeto">

  export type ProjetosOrderByWithAggregationInput = {
    id_projeto?: SortOrder
    id_turma?: SortOrder
    nome_projeto?: SortOrder
    _count?: ProjetosCountOrderByAggregateInput
    _avg?: ProjetosAvgOrderByAggregateInput
    _max?: ProjetosMaxOrderByAggregateInput
    _min?: ProjetosMinOrderByAggregateInput
    _sum?: ProjetosSumOrderByAggregateInput
  }

  export type ProjetosScalarWhereWithAggregatesInput = {
    AND?: ProjetosScalarWhereWithAggregatesInput | ProjetosScalarWhereWithAggregatesInput[]
    OR?: ProjetosScalarWhereWithAggregatesInput[]
    NOT?: ProjetosScalarWhereWithAggregatesInput | ProjetosScalarWhereWithAggregatesInput[]
    id_projeto?: IntWithAggregatesFilter<"Projetos"> | number
    id_turma?: IntWithAggregatesFilter<"Projetos"> | number
    nome_projeto?: StringWithAggregatesFilter<"Projetos"> | string
  }

  export type VotosWhereInput = {
    AND?: VotosWhereInput | VotosWhereInput[]
    OR?: VotosWhereInput[]
    NOT?: VotosWhereInput | VotosWhereInput[]
    id_voto?: IntFilter<"Votos"> | number
    id_projeto?: IntFilter<"Votos"> | number
    projeto?: XOR<ProjetosScalarRelationFilter, ProjetosWhereInput>
  }

  export type VotosOrderByWithRelationInput = {
    id_voto?: SortOrder
    id_projeto?: SortOrder
    projeto?: ProjetosOrderByWithRelationInput
  }

  export type VotosWhereUniqueInput = Prisma.AtLeast<{
    id_voto?: number
    AND?: VotosWhereInput | VotosWhereInput[]
    OR?: VotosWhereInput[]
    NOT?: VotosWhereInput | VotosWhereInput[]
    id_projeto?: IntFilter<"Votos"> | number
    projeto?: XOR<ProjetosScalarRelationFilter, ProjetosWhereInput>
  }, "id_voto">

  export type VotosOrderByWithAggregationInput = {
    id_voto?: SortOrder
    id_projeto?: SortOrder
    _count?: VotosCountOrderByAggregateInput
    _avg?: VotosAvgOrderByAggregateInput
    _max?: VotosMaxOrderByAggregateInput
    _min?: VotosMinOrderByAggregateInput
    _sum?: VotosSumOrderByAggregateInput
  }

  export type VotosScalarWhereWithAggregatesInput = {
    AND?: VotosScalarWhereWithAggregatesInput | VotosScalarWhereWithAggregatesInput[]
    OR?: VotosScalarWhereWithAggregatesInput[]
    NOT?: VotosScalarWhereWithAggregatesInput | VotosScalarWhereWithAggregatesInput[]
    id_voto?: IntWithAggregatesFilter<"Votos"> | number
    id_projeto?: IntWithAggregatesFilter<"Votos"> | number
  }

  export type SeriesCreateInput = {
    nome_serie: string
    turmas?: TurmasCreateNestedManyWithoutSeriesInput
  }

  export type SeriesUncheckedCreateInput = {
    id_serie?: number
    nome_serie: string
    turmas?: TurmasUncheckedCreateNestedManyWithoutSeriesInput
  }

  export type SeriesUpdateInput = {
    nome_serie?: StringFieldUpdateOperationsInput | string
    turmas?: TurmasUpdateManyWithoutSeriesNestedInput
  }

  export type SeriesUncheckedUpdateInput = {
    id_serie?: IntFieldUpdateOperationsInput | number
    nome_serie?: StringFieldUpdateOperationsInput | string
    turmas?: TurmasUncheckedUpdateManyWithoutSeriesNestedInput
  }

  export type SeriesCreateManyInput = {
    id_serie?: number
    nome_serie: string
  }

  export type SeriesUpdateManyMutationInput = {
    nome_serie?: StringFieldUpdateOperationsInput | string
  }

  export type SeriesUncheckedUpdateManyInput = {
    id_serie?: IntFieldUpdateOperationsInput | number
    nome_serie?: StringFieldUpdateOperationsInput | string
  }

  export type TurmasCreateInput = {
    nome_turma: string
    series: SeriesCreateNestedOneWithoutTurmasInput
    projetos?: ProjetosCreateNestedManyWithoutTurmaInput
  }

  export type TurmasUncheckedCreateInput = {
    id_turma?: number
    id_serie: number
    nome_turma: string
    projetos?: ProjetosUncheckedCreateNestedManyWithoutTurmaInput
  }

  export type TurmasUpdateInput = {
    nome_turma?: StringFieldUpdateOperationsInput | string
    series?: SeriesUpdateOneRequiredWithoutTurmasNestedInput
    projetos?: ProjetosUpdateManyWithoutTurmaNestedInput
  }

  export type TurmasUncheckedUpdateInput = {
    id_turma?: IntFieldUpdateOperationsInput | number
    id_serie?: IntFieldUpdateOperationsInput | number
    nome_turma?: StringFieldUpdateOperationsInput | string
    projetos?: ProjetosUncheckedUpdateManyWithoutTurmaNestedInput
  }

  export type TurmasCreateManyInput = {
    id_turma?: number
    id_serie: number
    nome_turma: string
  }

  export type TurmasUpdateManyMutationInput = {
    nome_turma?: StringFieldUpdateOperationsInput | string
  }

  export type TurmasUncheckedUpdateManyInput = {
    id_turma?: IntFieldUpdateOperationsInput | number
    id_serie?: IntFieldUpdateOperationsInput | number
    nome_turma?: StringFieldUpdateOperationsInput | string
  }

  export type ProjetosCreateInput = {
    nome_projeto: string
    turma: TurmasCreateNestedOneWithoutProjetosInput
    votos?: VotosCreateNestedManyWithoutProjetoInput
  }

  export type ProjetosUncheckedCreateInput = {
    id_projeto?: number
    id_turma: number
    nome_projeto: string
    votos?: VotosUncheckedCreateNestedManyWithoutProjetoInput
  }

  export type ProjetosUpdateInput = {
    nome_projeto?: StringFieldUpdateOperationsInput | string
    turma?: TurmasUpdateOneRequiredWithoutProjetosNestedInput
    votos?: VotosUpdateManyWithoutProjetoNestedInput
  }

  export type ProjetosUncheckedUpdateInput = {
    id_projeto?: IntFieldUpdateOperationsInput | number
    id_turma?: IntFieldUpdateOperationsInput | number
    nome_projeto?: StringFieldUpdateOperationsInput | string
    votos?: VotosUncheckedUpdateManyWithoutProjetoNestedInput
  }

  export type ProjetosCreateManyInput = {
    id_projeto?: number
    id_turma: number
    nome_projeto: string
  }

  export type ProjetosUpdateManyMutationInput = {
    nome_projeto?: StringFieldUpdateOperationsInput | string
  }

  export type ProjetosUncheckedUpdateManyInput = {
    id_projeto?: IntFieldUpdateOperationsInput | number
    id_turma?: IntFieldUpdateOperationsInput | number
    nome_projeto?: StringFieldUpdateOperationsInput | string
  }

  export type VotosCreateInput = {
    projeto: ProjetosCreateNestedOneWithoutVotosInput
  }

  export type VotosUncheckedCreateInput = {
    id_voto?: number
    id_projeto: number
  }

  export type VotosUpdateInput = {
    projeto?: ProjetosUpdateOneRequiredWithoutVotosNestedInput
  }

  export type VotosUncheckedUpdateInput = {
    id_voto?: IntFieldUpdateOperationsInput | number
    id_projeto?: IntFieldUpdateOperationsInput | number
  }

  export type VotosCreateManyInput = {
    id_voto?: number
    id_projeto: number
  }

  export type VotosUpdateManyMutationInput = {

  }

  export type VotosUncheckedUpdateManyInput = {
    id_voto?: IntFieldUpdateOperationsInput | number
    id_projeto?: IntFieldUpdateOperationsInput | number
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type TurmasListRelationFilter = {
    every?: TurmasWhereInput
    some?: TurmasWhereInput
    none?: TurmasWhereInput
  }

  export type TurmasOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SeriesCountOrderByAggregateInput = {
    id_serie?: SortOrder
    nome_serie?: SortOrder
  }

  export type SeriesAvgOrderByAggregateInput = {
    id_serie?: SortOrder
  }

  export type SeriesMaxOrderByAggregateInput = {
    id_serie?: SortOrder
    nome_serie?: SortOrder
  }

  export type SeriesMinOrderByAggregateInput = {
    id_serie?: SortOrder
    nome_serie?: SortOrder
  }

  export type SeriesSumOrderByAggregateInput = {
    id_serie?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type SeriesScalarRelationFilter = {
    is?: SeriesWhereInput
    isNot?: SeriesWhereInput
  }

  export type ProjetosListRelationFilter = {
    every?: ProjetosWhereInput
    some?: ProjetosWhereInput
    none?: ProjetosWhereInput
  }

  export type ProjetosOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TurmasId_serieNome_turmaCompoundUniqueInput = {
    id_serie: number
    nome_turma: string
  }

  export type TurmasCountOrderByAggregateInput = {
    id_turma?: SortOrder
    id_serie?: SortOrder
    nome_turma?: SortOrder
  }

  export type TurmasAvgOrderByAggregateInput = {
    id_turma?: SortOrder
    id_serie?: SortOrder
  }

  export type TurmasMaxOrderByAggregateInput = {
    id_turma?: SortOrder
    id_serie?: SortOrder
    nome_turma?: SortOrder
  }

  export type TurmasMinOrderByAggregateInput = {
    id_turma?: SortOrder
    id_serie?: SortOrder
    nome_turma?: SortOrder
  }

  export type TurmasSumOrderByAggregateInput = {
    id_turma?: SortOrder
    id_serie?: SortOrder
  }

  export type TurmasScalarRelationFilter = {
    is?: TurmasWhereInput
    isNot?: TurmasWhereInput
  }

  export type VotosListRelationFilter = {
    every?: VotosWhereInput
    some?: VotosWhereInput
    none?: VotosWhereInput
  }

  export type VotosOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProjetosId_turmaNome_projetoCompoundUniqueInput = {
    id_turma: number
    nome_projeto: string
  }

  export type ProjetosCountOrderByAggregateInput = {
    id_projeto?: SortOrder
    id_turma?: SortOrder
    nome_projeto?: SortOrder
  }

  export type ProjetosAvgOrderByAggregateInput = {
    id_projeto?: SortOrder
    id_turma?: SortOrder
  }

  export type ProjetosMaxOrderByAggregateInput = {
    id_projeto?: SortOrder
    id_turma?: SortOrder
    nome_projeto?: SortOrder
  }

  export type ProjetosMinOrderByAggregateInput = {
    id_projeto?: SortOrder
    id_turma?: SortOrder
    nome_projeto?: SortOrder
  }

  export type ProjetosSumOrderByAggregateInput = {
    id_projeto?: SortOrder
    id_turma?: SortOrder
  }

  export type ProjetosScalarRelationFilter = {
    is?: ProjetosWhereInput
    isNot?: ProjetosWhereInput
  }

  export type VotosCountOrderByAggregateInput = {
    id_voto?: SortOrder
    id_projeto?: SortOrder
  }

  export type VotosAvgOrderByAggregateInput = {
    id_voto?: SortOrder
    id_projeto?: SortOrder
  }

  export type VotosMaxOrderByAggregateInput = {
    id_voto?: SortOrder
    id_projeto?: SortOrder
  }

  export type VotosMinOrderByAggregateInput = {
    id_voto?: SortOrder
    id_projeto?: SortOrder
  }

  export type VotosSumOrderByAggregateInput = {
    id_voto?: SortOrder
    id_projeto?: SortOrder
  }

  export type TurmasCreateNestedManyWithoutSeriesInput = {
    create?: XOR<TurmasCreateWithoutSeriesInput, TurmasUncheckedCreateWithoutSeriesInput> | TurmasCreateWithoutSeriesInput[] | TurmasUncheckedCreateWithoutSeriesInput[]
    connectOrCreate?: TurmasCreateOrConnectWithoutSeriesInput | TurmasCreateOrConnectWithoutSeriesInput[]
    createMany?: TurmasCreateManySeriesInputEnvelope
    connect?: TurmasWhereUniqueInput | TurmasWhereUniqueInput[]
  }

  export type TurmasUncheckedCreateNestedManyWithoutSeriesInput = {
    create?: XOR<TurmasCreateWithoutSeriesInput, TurmasUncheckedCreateWithoutSeriesInput> | TurmasCreateWithoutSeriesInput[] | TurmasUncheckedCreateWithoutSeriesInput[]
    connectOrCreate?: TurmasCreateOrConnectWithoutSeriesInput | TurmasCreateOrConnectWithoutSeriesInput[]
    createMany?: TurmasCreateManySeriesInputEnvelope
    connect?: TurmasWhereUniqueInput | TurmasWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type TurmasUpdateManyWithoutSeriesNestedInput = {
    create?: XOR<TurmasCreateWithoutSeriesInput, TurmasUncheckedCreateWithoutSeriesInput> | TurmasCreateWithoutSeriesInput[] | TurmasUncheckedCreateWithoutSeriesInput[]
    connectOrCreate?: TurmasCreateOrConnectWithoutSeriesInput | TurmasCreateOrConnectWithoutSeriesInput[]
    upsert?: TurmasUpsertWithWhereUniqueWithoutSeriesInput | TurmasUpsertWithWhereUniqueWithoutSeriesInput[]
    createMany?: TurmasCreateManySeriesInputEnvelope
    set?: TurmasWhereUniqueInput | TurmasWhereUniqueInput[]
    disconnect?: TurmasWhereUniqueInput | TurmasWhereUniqueInput[]
    delete?: TurmasWhereUniqueInput | TurmasWhereUniqueInput[]
    connect?: TurmasWhereUniqueInput | TurmasWhereUniqueInput[]
    update?: TurmasUpdateWithWhereUniqueWithoutSeriesInput | TurmasUpdateWithWhereUniqueWithoutSeriesInput[]
    updateMany?: TurmasUpdateManyWithWhereWithoutSeriesInput | TurmasUpdateManyWithWhereWithoutSeriesInput[]
    deleteMany?: TurmasScalarWhereInput | TurmasScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type TurmasUncheckedUpdateManyWithoutSeriesNestedInput = {
    create?: XOR<TurmasCreateWithoutSeriesInput, TurmasUncheckedCreateWithoutSeriesInput> | TurmasCreateWithoutSeriesInput[] | TurmasUncheckedCreateWithoutSeriesInput[]
    connectOrCreate?: TurmasCreateOrConnectWithoutSeriesInput | TurmasCreateOrConnectWithoutSeriesInput[]
    upsert?: TurmasUpsertWithWhereUniqueWithoutSeriesInput | TurmasUpsertWithWhereUniqueWithoutSeriesInput[]
    createMany?: TurmasCreateManySeriesInputEnvelope
    set?: TurmasWhereUniqueInput | TurmasWhereUniqueInput[]
    disconnect?: TurmasWhereUniqueInput | TurmasWhereUniqueInput[]
    delete?: TurmasWhereUniqueInput | TurmasWhereUniqueInput[]
    connect?: TurmasWhereUniqueInput | TurmasWhereUniqueInput[]
    update?: TurmasUpdateWithWhereUniqueWithoutSeriesInput | TurmasUpdateWithWhereUniqueWithoutSeriesInput[]
    updateMany?: TurmasUpdateManyWithWhereWithoutSeriesInput | TurmasUpdateManyWithWhereWithoutSeriesInput[]
    deleteMany?: TurmasScalarWhereInput | TurmasScalarWhereInput[]
  }

  export type SeriesCreateNestedOneWithoutTurmasInput = {
    create?: XOR<SeriesCreateWithoutTurmasInput, SeriesUncheckedCreateWithoutTurmasInput>
    connectOrCreate?: SeriesCreateOrConnectWithoutTurmasInput
    connect?: SeriesWhereUniqueInput
  }

  export type ProjetosCreateNestedManyWithoutTurmaInput = {
    create?: XOR<ProjetosCreateWithoutTurmaInput, ProjetosUncheckedCreateWithoutTurmaInput> | ProjetosCreateWithoutTurmaInput[] | ProjetosUncheckedCreateWithoutTurmaInput[]
    connectOrCreate?: ProjetosCreateOrConnectWithoutTurmaInput | ProjetosCreateOrConnectWithoutTurmaInput[]
    createMany?: ProjetosCreateManyTurmaInputEnvelope
    connect?: ProjetosWhereUniqueInput | ProjetosWhereUniqueInput[]
  }

  export type ProjetosUncheckedCreateNestedManyWithoutTurmaInput = {
    create?: XOR<ProjetosCreateWithoutTurmaInput, ProjetosUncheckedCreateWithoutTurmaInput> | ProjetosCreateWithoutTurmaInput[] | ProjetosUncheckedCreateWithoutTurmaInput[]
    connectOrCreate?: ProjetosCreateOrConnectWithoutTurmaInput | ProjetosCreateOrConnectWithoutTurmaInput[]
    createMany?: ProjetosCreateManyTurmaInputEnvelope
    connect?: ProjetosWhereUniqueInput | ProjetosWhereUniqueInput[]
  }

  export type SeriesUpdateOneRequiredWithoutTurmasNestedInput = {
    create?: XOR<SeriesCreateWithoutTurmasInput, SeriesUncheckedCreateWithoutTurmasInput>
    connectOrCreate?: SeriesCreateOrConnectWithoutTurmasInput
    upsert?: SeriesUpsertWithoutTurmasInput
    connect?: SeriesWhereUniqueInput
    update?: XOR<XOR<SeriesUpdateToOneWithWhereWithoutTurmasInput, SeriesUpdateWithoutTurmasInput>, SeriesUncheckedUpdateWithoutTurmasInput>
  }

  export type ProjetosUpdateManyWithoutTurmaNestedInput = {
    create?: XOR<ProjetosCreateWithoutTurmaInput, ProjetosUncheckedCreateWithoutTurmaInput> | ProjetosCreateWithoutTurmaInput[] | ProjetosUncheckedCreateWithoutTurmaInput[]
    connectOrCreate?: ProjetosCreateOrConnectWithoutTurmaInput | ProjetosCreateOrConnectWithoutTurmaInput[]
    upsert?: ProjetosUpsertWithWhereUniqueWithoutTurmaInput | ProjetosUpsertWithWhereUniqueWithoutTurmaInput[]
    createMany?: ProjetosCreateManyTurmaInputEnvelope
    set?: ProjetosWhereUniqueInput | ProjetosWhereUniqueInput[]
    disconnect?: ProjetosWhereUniqueInput | ProjetosWhereUniqueInput[]
    delete?: ProjetosWhereUniqueInput | ProjetosWhereUniqueInput[]
    connect?: ProjetosWhereUniqueInput | ProjetosWhereUniqueInput[]
    update?: ProjetosUpdateWithWhereUniqueWithoutTurmaInput | ProjetosUpdateWithWhereUniqueWithoutTurmaInput[]
    updateMany?: ProjetosUpdateManyWithWhereWithoutTurmaInput | ProjetosUpdateManyWithWhereWithoutTurmaInput[]
    deleteMany?: ProjetosScalarWhereInput | ProjetosScalarWhereInput[]
  }

  export type ProjetosUncheckedUpdateManyWithoutTurmaNestedInput = {
    create?: XOR<ProjetosCreateWithoutTurmaInput, ProjetosUncheckedCreateWithoutTurmaInput> | ProjetosCreateWithoutTurmaInput[] | ProjetosUncheckedCreateWithoutTurmaInput[]
    connectOrCreate?: ProjetosCreateOrConnectWithoutTurmaInput | ProjetosCreateOrConnectWithoutTurmaInput[]
    upsert?: ProjetosUpsertWithWhereUniqueWithoutTurmaInput | ProjetosUpsertWithWhereUniqueWithoutTurmaInput[]
    createMany?: ProjetosCreateManyTurmaInputEnvelope
    set?: ProjetosWhereUniqueInput | ProjetosWhereUniqueInput[]
    disconnect?: ProjetosWhereUniqueInput | ProjetosWhereUniqueInput[]
    delete?: ProjetosWhereUniqueInput | ProjetosWhereUniqueInput[]
    connect?: ProjetosWhereUniqueInput | ProjetosWhereUniqueInput[]
    update?: ProjetosUpdateWithWhereUniqueWithoutTurmaInput | ProjetosUpdateWithWhereUniqueWithoutTurmaInput[]
    updateMany?: ProjetosUpdateManyWithWhereWithoutTurmaInput | ProjetosUpdateManyWithWhereWithoutTurmaInput[]
    deleteMany?: ProjetosScalarWhereInput | ProjetosScalarWhereInput[]
  }

  export type TurmasCreateNestedOneWithoutProjetosInput = {
    create?: XOR<TurmasCreateWithoutProjetosInput, TurmasUncheckedCreateWithoutProjetosInput>
    connectOrCreate?: TurmasCreateOrConnectWithoutProjetosInput
    connect?: TurmasWhereUniqueInput
  }

  export type VotosCreateNestedManyWithoutProjetoInput = {
    create?: XOR<VotosCreateWithoutProjetoInput, VotosUncheckedCreateWithoutProjetoInput> | VotosCreateWithoutProjetoInput[] | VotosUncheckedCreateWithoutProjetoInput[]
    connectOrCreate?: VotosCreateOrConnectWithoutProjetoInput | VotosCreateOrConnectWithoutProjetoInput[]
    createMany?: VotosCreateManyProjetoInputEnvelope
    connect?: VotosWhereUniqueInput | VotosWhereUniqueInput[]
  }

  export type VotosUncheckedCreateNestedManyWithoutProjetoInput = {
    create?: XOR<VotosCreateWithoutProjetoInput, VotosUncheckedCreateWithoutProjetoInput> | VotosCreateWithoutProjetoInput[] | VotosUncheckedCreateWithoutProjetoInput[]
    connectOrCreate?: VotosCreateOrConnectWithoutProjetoInput | VotosCreateOrConnectWithoutProjetoInput[]
    createMany?: VotosCreateManyProjetoInputEnvelope
    connect?: VotosWhereUniqueInput | VotosWhereUniqueInput[]
  }

  export type TurmasUpdateOneRequiredWithoutProjetosNestedInput = {
    create?: XOR<TurmasCreateWithoutProjetosInput, TurmasUncheckedCreateWithoutProjetosInput>
    connectOrCreate?: TurmasCreateOrConnectWithoutProjetosInput
    upsert?: TurmasUpsertWithoutProjetosInput
    connect?: TurmasWhereUniqueInput
    update?: XOR<XOR<TurmasUpdateToOneWithWhereWithoutProjetosInput, TurmasUpdateWithoutProjetosInput>, TurmasUncheckedUpdateWithoutProjetosInput>
  }

  export type VotosUpdateManyWithoutProjetoNestedInput = {
    create?: XOR<VotosCreateWithoutProjetoInput, VotosUncheckedCreateWithoutProjetoInput> | VotosCreateWithoutProjetoInput[] | VotosUncheckedCreateWithoutProjetoInput[]
    connectOrCreate?: VotosCreateOrConnectWithoutProjetoInput | VotosCreateOrConnectWithoutProjetoInput[]
    upsert?: VotosUpsertWithWhereUniqueWithoutProjetoInput | VotosUpsertWithWhereUniqueWithoutProjetoInput[]
    createMany?: VotosCreateManyProjetoInputEnvelope
    set?: VotosWhereUniqueInput | VotosWhereUniqueInput[]
    disconnect?: VotosWhereUniqueInput | VotosWhereUniqueInput[]
    delete?: VotosWhereUniqueInput | VotosWhereUniqueInput[]
    connect?: VotosWhereUniqueInput | VotosWhereUniqueInput[]
    update?: VotosUpdateWithWhereUniqueWithoutProjetoInput | VotosUpdateWithWhereUniqueWithoutProjetoInput[]
    updateMany?: VotosUpdateManyWithWhereWithoutProjetoInput | VotosUpdateManyWithWhereWithoutProjetoInput[]
    deleteMany?: VotosScalarWhereInput | VotosScalarWhereInput[]
  }

  export type VotosUncheckedUpdateManyWithoutProjetoNestedInput = {
    create?: XOR<VotosCreateWithoutProjetoInput, VotosUncheckedCreateWithoutProjetoInput> | VotosCreateWithoutProjetoInput[] | VotosUncheckedCreateWithoutProjetoInput[]
    connectOrCreate?: VotosCreateOrConnectWithoutProjetoInput | VotosCreateOrConnectWithoutProjetoInput[]
    upsert?: VotosUpsertWithWhereUniqueWithoutProjetoInput | VotosUpsertWithWhereUniqueWithoutProjetoInput[]
    createMany?: VotosCreateManyProjetoInputEnvelope
    set?: VotosWhereUniqueInput | VotosWhereUniqueInput[]
    disconnect?: VotosWhereUniqueInput | VotosWhereUniqueInput[]
    delete?: VotosWhereUniqueInput | VotosWhereUniqueInput[]
    connect?: VotosWhereUniqueInput | VotosWhereUniqueInput[]
    update?: VotosUpdateWithWhereUniqueWithoutProjetoInput | VotosUpdateWithWhereUniqueWithoutProjetoInput[]
    updateMany?: VotosUpdateManyWithWhereWithoutProjetoInput | VotosUpdateManyWithWhereWithoutProjetoInput[]
    deleteMany?: VotosScalarWhereInput | VotosScalarWhereInput[]
  }

  export type ProjetosCreateNestedOneWithoutVotosInput = {
    create?: XOR<ProjetosCreateWithoutVotosInput, ProjetosUncheckedCreateWithoutVotosInput>
    connectOrCreate?: ProjetosCreateOrConnectWithoutVotosInput
    connect?: ProjetosWhereUniqueInput
  }

  export type ProjetosUpdateOneRequiredWithoutVotosNestedInput = {
    create?: XOR<ProjetosCreateWithoutVotosInput, ProjetosUncheckedCreateWithoutVotosInput>
    connectOrCreate?: ProjetosCreateOrConnectWithoutVotosInput
    upsert?: ProjetosUpsertWithoutVotosInput
    connect?: ProjetosWhereUniqueInput
    update?: XOR<XOR<ProjetosUpdateToOneWithWhereWithoutVotosInput, ProjetosUpdateWithoutVotosInput>, ProjetosUncheckedUpdateWithoutVotosInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type TurmasCreateWithoutSeriesInput = {
    nome_turma: string
    projetos?: ProjetosCreateNestedManyWithoutTurmaInput
  }

  export type TurmasUncheckedCreateWithoutSeriesInput = {
    id_turma?: number
    nome_turma: string
    projetos?: ProjetosUncheckedCreateNestedManyWithoutTurmaInput
  }

  export type TurmasCreateOrConnectWithoutSeriesInput = {
    where: TurmasWhereUniqueInput
    create: XOR<TurmasCreateWithoutSeriesInput, TurmasUncheckedCreateWithoutSeriesInput>
  }

  export type TurmasCreateManySeriesInputEnvelope = {
    data: TurmasCreateManySeriesInput | TurmasCreateManySeriesInput[]
  }

  export type TurmasUpsertWithWhereUniqueWithoutSeriesInput = {
    where: TurmasWhereUniqueInput
    update: XOR<TurmasUpdateWithoutSeriesInput, TurmasUncheckedUpdateWithoutSeriesInput>
    create: XOR<TurmasCreateWithoutSeriesInput, TurmasUncheckedCreateWithoutSeriesInput>
  }

  export type TurmasUpdateWithWhereUniqueWithoutSeriesInput = {
    where: TurmasWhereUniqueInput
    data: XOR<TurmasUpdateWithoutSeriesInput, TurmasUncheckedUpdateWithoutSeriesInput>
  }

  export type TurmasUpdateManyWithWhereWithoutSeriesInput = {
    where: TurmasScalarWhereInput
    data: XOR<TurmasUpdateManyMutationInput, TurmasUncheckedUpdateManyWithoutSeriesInput>
  }

  export type TurmasScalarWhereInput = {
    AND?: TurmasScalarWhereInput | TurmasScalarWhereInput[]
    OR?: TurmasScalarWhereInput[]
    NOT?: TurmasScalarWhereInput | TurmasScalarWhereInput[]
    id_turma?: IntFilter<"Turmas"> | number
    id_serie?: IntFilter<"Turmas"> | number
    nome_turma?: StringFilter<"Turmas"> | string
  }

  export type SeriesCreateWithoutTurmasInput = {
    nome_serie: string
  }

  export type SeriesUncheckedCreateWithoutTurmasInput = {
    id_serie?: number
    nome_serie: string
  }

  export type SeriesCreateOrConnectWithoutTurmasInput = {
    where: SeriesWhereUniqueInput
    create: XOR<SeriesCreateWithoutTurmasInput, SeriesUncheckedCreateWithoutTurmasInput>
  }

  export type ProjetosCreateWithoutTurmaInput = {
    nome_projeto: string
    votos?: VotosCreateNestedManyWithoutProjetoInput
  }

  export type ProjetosUncheckedCreateWithoutTurmaInput = {
    id_projeto?: number
    nome_projeto: string
    votos?: VotosUncheckedCreateNestedManyWithoutProjetoInput
  }

  export type ProjetosCreateOrConnectWithoutTurmaInput = {
    where: ProjetosWhereUniqueInput
    create: XOR<ProjetosCreateWithoutTurmaInput, ProjetosUncheckedCreateWithoutTurmaInput>
  }

  export type ProjetosCreateManyTurmaInputEnvelope = {
    data: ProjetosCreateManyTurmaInput | ProjetosCreateManyTurmaInput[]
  }

  export type SeriesUpsertWithoutTurmasInput = {
    update: XOR<SeriesUpdateWithoutTurmasInput, SeriesUncheckedUpdateWithoutTurmasInput>
    create: XOR<SeriesCreateWithoutTurmasInput, SeriesUncheckedCreateWithoutTurmasInput>
    where?: SeriesWhereInput
  }

  export type SeriesUpdateToOneWithWhereWithoutTurmasInput = {
    where?: SeriesWhereInput
    data: XOR<SeriesUpdateWithoutTurmasInput, SeriesUncheckedUpdateWithoutTurmasInput>
  }

  export type SeriesUpdateWithoutTurmasInput = {
    nome_serie?: StringFieldUpdateOperationsInput | string
  }

  export type SeriesUncheckedUpdateWithoutTurmasInput = {
    id_serie?: IntFieldUpdateOperationsInput | number
    nome_serie?: StringFieldUpdateOperationsInput | string
  }

  export type ProjetosUpsertWithWhereUniqueWithoutTurmaInput = {
    where: ProjetosWhereUniqueInput
    update: XOR<ProjetosUpdateWithoutTurmaInput, ProjetosUncheckedUpdateWithoutTurmaInput>
    create: XOR<ProjetosCreateWithoutTurmaInput, ProjetosUncheckedCreateWithoutTurmaInput>
  }

  export type ProjetosUpdateWithWhereUniqueWithoutTurmaInput = {
    where: ProjetosWhereUniqueInput
    data: XOR<ProjetosUpdateWithoutTurmaInput, ProjetosUncheckedUpdateWithoutTurmaInput>
  }

  export type ProjetosUpdateManyWithWhereWithoutTurmaInput = {
    where: ProjetosScalarWhereInput
    data: XOR<ProjetosUpdateManyMutationInput, ProjetosUncheckedUpdateManyWithoutTurmaInput>
  }

  export type ProjetosScalarWhereInput = {
    AND?: ProjetosScalarWhereInput | ProjetosScalarWhereInput[]
    OR?: ProjetosScalarWhereInput[]
    NOT?: ProjetosScalarWhereInput | ProjetosScalarWhereInput[]
    id_projeto?: IntFilter<"Projetos"> | number
    id_turma?: IntFilter<"Projetos"> | number
    nome_projeto?: StringFilter<"Projetos"> | string
  }

  export type TurmasCreateWithoutProjetosInput = {
    nome_turma: string
    series: SeriesCreateNestedOneWithoutTurmasInput
  }

  export type TurmasUncheckedCreateWithoutProjetosInput = {
    id_turma?: number
    id_serie: number
    nome_turma: string
  }

  export type TurmasCreateOrConnectWithoutProjetosInput = {
    where: TurmasWhereUniqueInput
    create: XOR<TurmasCreateWithoutProjetosInput, TurmasUncheckedCreateWithoutProjetosInput>
  }

  export type VotosCreateWithoutProjetoInput = {

  }

  export type VotosUncheckedCreateWithoutProjetoInput = {
    id_voto?: number
  }

  export type VotosCreateOrConnectWithoutProjetoInput = {
    where: VotosWhereUniqueInput
    create: XOR<VotosCreateWithoutProjetoInput, VotosUncheckedCreateWithoutProjetoInput>
  }

  export type VotosCreateManyProjetoInputEnvelope = {
    data: VotosCreateManyProjetoInput | VotosCreateManyProjetoInput[]
  }

  export type TurmasUpsertWithoutProjetosInput = {
    update: XOR<TurmasUpdateWithoutProjetosInput, TurmasUncheckedUpdateWithoutProjetosInput>
    create: XOR<TurmasCreateWithoutProjetosInput, TurmasUncheckedCreateWithoutProjetosInput>
    where?: TurmasWhereInput
  }

  export type TurmasUpdateToOneWithWhereWithoutProjetosInput = {
    where?: TurmasWhereInput
    data: XOR<TurmasUpdateWithoutProjetosInput, TurmasUncheckedUpdateWithoutProjetosInput>
  }

  export type TurmasUpdateWithoutProjetosInput = {
    nome_turma?: StringFieldUpdateOperationsInput | string
    series?: SeriesUpdateOneRequiredWithoutTurmasNestedInput
  }

  export type TurmasUncheckedUpdateWithoutProjetosInput = {
    id_turma?: IntFieldUpdateOperationsInput | number
    id_serie?: IntFieldUpdateOperationsInput | number
    nome_turma?: StringFieldUpdateOperationsInput | string
  }

  export type VotosUpsertWithWhereUniqueWithoutProjetoInput = {
    where: VotosWhereUniqueInput
    update: XOR<VotosUpdateWithoutProjetoInput, VotosUncheckedUpdateWithoutProjetoInput>
    create: XOR<VotosCreateWithoutProjetoInput, VotosUncheckedCreateWithoutProjetoInput>
  }

  export type VotosUpdateWithWhereUniqueWithoutProjetoInput = {
    where: VotosWhereUniqueInput
    data: XOR<VotosUpdateWithoutProjetoInput, VotosUncheckedUpdateWithoutProjetoInput>
  }

  export type VotosUpdateManyWithWhereWithoutProjetoInput = {
    where: VotosScalarWhereInput
    data: XOR<VotosUpdateManyMutationInput, VotosUncheckedUpdateManyWithoutProjetoInput>
  }

  export type VotosScalarWhereInput = {
    AND?: VotosScalarWhereInput | VotosScalarWhereInput[]
    OR?: VotosScalarWhereInput[]
    NOT?: VotosScalarWhereInput | VotosScalarWhereInput[]
    id_voto?: IntFilter<"Votos"> | number
    id_projeto?: IntFilter<"Votos"> | number
  }

  export type ProjetosCreateWithoutVotosInput = {
    nome_projeto: string
    turma: TurmasCreateNestedOneWithoutProjetosInput
  }

  export type ProjetosUncheckedCreateWithoutVotosInput = {
    id_projeto?: number
    id_turma: number
    nome_projeto: string
  }

  export type ProjetosCreateOrConnectWithoutVotosInput = {
    where: ProjetosWhereUniqueInput
    create: XOR<ProjetosCreateWithoutVotosInput, ProjetosUncheckedCreateWithoutVotosInput>
  }

  export type ProjetosUpsertWithoutVotosInput = {
    update: XOR<ProjetosUpdateWithoutVotosInput, ProjetosUncheckedUpdateWithoutVotosInput>
    create: XOR<ProjetosCreateWithoutVotosInput, ProjetosUncheckedCreateWithoutVotosInput>
    where?: ProjetosWhereInput
  }

  export type ProjetosUpdateToOneWithWhereWithoutVotosInput = {
    where?: ProjetosWhereInput
    data: XOR<ProjetosUpdateWithoutVotosInput, ProjetosUncheckedUpdateWithoutVotosInput>
  }

  export type ProjetosUpdateWithoutVotosInput = {
    nome_projeto?: StringFieldUpdateOperationsInput | string
    turma?: TurmasUpdateOneRequiredWithoutProjetosNestedInput
  }

  export type ProjetosUncheckedUpdateWithoutVotosInput = {
    id_projeto?: IntFieldUpdateOperationsInput | number
    id_turma?: IntFieldUpdateOperationsInput | number
    nome_projeto?: StringFieldUpdateOperationsInput | string
  }

  export type TurmasCreateManySeriesInput = {
    id_turma?: number
    nome_turma: string
  }

  export type TurmasUpdateWithoutSeriesInput = {
    nome_turma?: StringFieldUpdateOperationsInput | string
    projetos?: ProjetosUpdateManyWithoutTurmaNestedInput
  }

  export type TurmasUncheckedUpdateWithoutSeriesInput = {
    id_turma?: IntFieldUpdateOperationsInput | number
    nome_turma?: StringFieldUpdateOperationsInput | string
    projetos?: ProjetosUncheckedUpdateManyWithoutTurmaNestedInput
  }

  export type TurmasUncheckedUpdateManyWithoutSeriesInput = {
    id_turma?: IntFieldUpdateOperationsInput | number
    nome_turma?: StringFieldUpdateOperationsInput | string
  }

  export type ProjetosCreateManyTurmaInput = {
    id_projeto?: number
    nome_projeto: string
  }

  export type ProjetosUpdateWithoutTurmaInput = {
    nome_projeto?: StringFieldUpdateOperationsInput | string
    votos?: VotosUpdateManyWithoutProjetoNestedInput
  }

  export type ProjetosUncheckedUpdateWithoutTurmaInput = {
    id_projeto?: IntFieldUpdateOperationsInput | number
    nome_projeto?: StringFieldUpdateOperationsInput | string
    votos?: VotosUncheckedUpdateManyWithoutProjetoNestedInput
  }

  export type ProjetosUncheckedUpdateManyWithoutTurmaInput = {
    id_projeto?: IntFieldUpdateOperationsInput | number
    nome_projeto?: StringFieldUpdateOperationsInput | string
  }

  export type VotosCreateManyProjetoInput = {
    id_voto?: number
  }

  export type VotosUpdateWithoutProjetoInput = {

  }

  export type VotosUncheckedUpdateWithoutProjetoInput = {
    id_voto?: IntFieldUpdateOperationsInput | number
  }

  export type VotosUncheckedUpdateManyWithoutProjetoInput = {
    id_voto?: IntFieldUpdateOperationsInput | number
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}