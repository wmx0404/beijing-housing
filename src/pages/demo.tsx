import { TargetTwo } from "@icon-park/react";
import { type } from "os";
import { act, createContext, useCallback, useContext, useReducer, useRef, useState } from "react";

const productList = [
    {
        id: 1,
        name: "语文",
        price: 18
    },
    {
        id: 2,
        name: '数学',
        price: 33
    },
    {
        id: 3,
        name: '英语',
        price: 78
    }
];

// const initialValue = {
//     item: [],
//     totalPrice: 0,
//     totalCount: 0
// };

// // @ts-ignore
// const reducer = (state, action) => {


//     switch (action.type) {
//         case 'add':

//             const existIndex = state.item.findIndex((item) => item?.id === action.payload.id);

//             let newList = [];
//             if (existIndex >= 0) {
//                 newList = [...state.item];
//                 newList[existIndex] = {
//                     ...newList[existIndex],
//                     quantity: newList[existIndex].quantity + 1
//                 };
//             } else {
//                 newList = [
//                     ...state.item,
//                     {
//                         ...action.payload,
//                         quantity: 1
//                     }
//                 ];

//             }
//             return {
//                 ...state,
//                 item: newList,
//                 totalPrice: newList.reduce((acc, cur) => acc + cur.price * cur.quantity, 0),
//                 totalCount: newList.reduce((acc, cur) => acc + cur.quantity, 0)
//             };
//         case 'remove':
//             let filterList = state.item.filter((item) => item.id !== action.payload.id);
//             return {
//                 ...state,
//                 item: filterList,
//                 totalPrice: filterList.reduce((acc, cur) => acc + cur.price * cur.quantity, 0),
//                 totalCount: filterList.reduce((acc, cur) => acc + cur.quantity, 0)
//             };
//         case 'updateQuantity':
//             if (action.payload.quantity === 0) {
//                 return reducer(state, { payload: action.payload, type: 'remove' });
//             }
//             const updateList = state.item.map((item) => item.id === action.payload.id ? { ...item, quantity: action.payload.quantity } : item);
//             return {
//                 ...state,
//                 item: updateList,
//                 totalPrice: updateList.reduce((acc, cur) => acc + cur.price * cur.quantity, 0),
//                 totalCount: updateList.reduce((acc, cur) => acc + cur.quantity, 0)
//             };
//         case 'reset':
//             return initialValue;
//         default:
//             return state;
//     }
// };




// export const ReducerDemo = () => {

//     const [state, dispatch] = useReducer(reducer, initialValue);

//     return <>
//         {productList.map((item) => <div key={item.id} style={{ display: 'flex' }}>
//             <div>{item.name}:{item.price}</div>
//             <button onClick={() => dispatch({
//                 type: 'add',
//                 payload: item

//             })}>添加商品</button>
//             <button onClick={() => dispatch({
//                 type: 'remove',
//                 payload: item

//             })}>移除商品</button>
//         </div>)}

//         <div>购物车</div>


//         {state.item.map((item) => {
//             return <div key={item.id}>
//                 {item.name}:总价{item.quantity * item.price}
//                 <button onClick={() => dispatch({
//                     type: 'updateQuantity',
//                     payload: {
//                         ...item,
//                         quantity: item.quantity - 1
//                     }
//                 })}>-</button>
//                 <button onClick={() => dispatch({
//                     type: 'updateQuantity',
//                     payload: {
//                         ...item,
//                         quantity: item.quantity + 1
//                     }
//                 })}>+</button>
//             </div>;
//         })}
//         <div>购物车总数:{state.totalCount}</div>
//         <div>总金额：{state.totalPrice}</div>
//         <button onClick={() => dispatch({
//             type: 'reset'
//         })}>重置</button>
//     </>;
// };


// export const UserContext = createContext({
//     user: {
//         name: '默认姓名',
//     },
//     setUser: () => { }

// });
// const userinfo = {
//     name: 'Bob',
//     sex: 'male',
//     age: 30
// };
// export const UserContextProvider = ({ children }) => {
//     const [user, setUser] = useState(userinfo);
//     return <UserContext value={{ user, setUser }}>{children}</UserContext>;
// };
// export const Demo = () => {

//     return <UserContextProvider>
//         <div>内部需要使用到user信息的子元素</div>
//     </UserContextProvider>;
// };
// // 子组件
// export const ChildDemo = () => {
//     const { user, setUser } = useContext(UserContext);

//     const handleUser = () => {
//         setUser({
//             ...user,
//             age: 1
//         });
//     };

//     return <div>{user.name}</div>;
// };

// export const RefDemo = () => {
//     const [time, setTime] = useState(0);

//     const intervalId = useRef(null);



//     const start = () => {
//         intervalId.current = setInterval(() => {
//             setTime((prve) => prve + 1);
//         }, 1000);
//     };

//     const stop = () => {
//         clearInterval(intervalId.current);
//     };

//     return <div>
//         <div>
//             {time}
//         </div>
//         <button onClick={start}>start</button>
//         <button onClick={stop}>stop</button>
//     </div>;
// };

// export const FocusInput = () => {
//     const inputRef = useRef(null);

//     const click = () => {
//         inputRef.current.focus();
//     };

//     return <div>
//         <input ref={inputRef} type="text" />
//         <button onClick={click}>focus input</button>
//     </div>;
// };


// // 用reducer封装一个hook
// const init = (initialValue) => {
//     if (typeof (initialValue) === 'function') {
//         return initialValue();
//     }
//     return initialValue;
// };

// const useCustomState = (initialValue) => {

//     const reducer = (state, action) => {
//         if (typeof (action) === 'function') {
//             return action(state);
//         }
//         return action;
//     };

//     const [state, dispatch] = useReducer(reducer, initialValue, init);

//     const setState = (newValue) => {
//         dispatch(newValue);
//     };

//     return [state, setState];
// };

// function Test() {
//     this.a = 1;
// }
// console.log(Test.prototype);

// Test.prototype.b = 2;

// const test = new Test();
// console.log(test.__proto__);

// console.log(Test.prototype === test.__proto__);
// // Test.prototype => { __proto__}
// console.log(Test.prototype.__proto__ === Object.prototype);
// // console.log(Object.prototype.__proto__);

// Object.prototype.c = 3;

// console.log(test);

// test={
//     a: 1,
//         __proto__ = Test.prototype = {
//             b: 2,
//             __proto__: Object.prototype={
//              C:3
// }
//         };
// }

// Function Object ： 函数 对象
// Text函数是由new Function构造出来的
// console.log(Text.__proto__===Function.prototype)

// const Test= new Function()
// console.log(Function.__proto__);
// console.log(Function.prototype);
// console.log(Function.__proto__ === Function.prototype)

// const obj = {};
// const obj = new Object();
// console.log(Object.prototype === Function.__proto__);
// console.log(Object.__proto__ === Function.__proto__);

// test => {
//     a: 1,
//         b: 2;
// };
// console.log(test.hasOwnproperty('a'))
// console.log(test.hasOwnproperty('b'))
// console.log(test.hasOwnproperty('c'))

// console.log('a' in test)
// console.log('b' in test)
// console.log('c' in test)

// test.constructor => 实例化test对象的构造函数 Test()
// console.log(test.constructor === Test)



// var obj = {
//     a: 2,
//     foo: function () {
//         var that = this;
//         function test() {
//             console.log(that.a);
//         }
//         test();

//     }
// };
// obj.foo();

// function fn() {
//     console.log(this);
// }
// fn();

// var a = 10;
// function foo() {
//     (function test() {
//         console.log(this);
//     })();
// }
// var obj = {
//     a: 2,
//     foo: foo
// };

// var a = 0;
// var obj = {
//     a: 2,
//     foo: function () {
//         var c = this.a;
//         return function test() {
//             console.log(this);
//             return c;
//         };
//     }
// };

// var fn = obj.foo();
// console.log(fn());

// function foo() {
//     console.log(this.a);
// }

// var obj = {
//     a: 1,
//     foo: foo,
//     obj2: {
//         a: 2,
//         foo: foo
//     }
// };

// obj.foo();
// obj.obj2.foo();

// var a = 0;
// function foo() {
//     console.log(this.a);
// }
// var obj = {
//     a: 1,
//     foo: foo
// };
// obj.foo();
// var bar = obj.foo;
// bar();

// var a = 0;
// function foo() {
//     console.log(this.a);
// }

// function bar(fn) {
//     fn();
// }

// var obj = {
//     a: 1,
//     foo: foo
// };

// bar(obj.foo);

// setTimeout(function () {
//     console.log(this);
// }, 1000);

// function foo() {
//     console.log(this.a);
// }

// var a = 2;
// var obj = {
//     a: 3,
//     foo: foo
// };
// var p = { a: 4 };

// obj.foo();

// (p.foo = obj.foo)();

// p.foo = obj.foo;
// p.foo();

// var a = 0;
// function foo() {
//     console.log(this.a);
// }

// var obj = { a: 2 };
// foo();
// foo.call(obj);
// foo.apply(obj);
// var fn = foo.bind(obj);
// fn();


// var a = 0;
// function foo() {
//     console.log(this.a);
// }

// var obj = { a: 2 };
// var bar = function () {
//     foo.call(obj);
// };

// bar()
// setTimeout(bar, 1000);
// bar.call(window)

// var id = 'window';
// function fn(el) {
//     console.log(el, this.id);
// }

// var obj = {
//     id: 'fn'
// };

// var arr = [1, 2, 3];
// arr.forEach(fn);

// arr.forEach(function (el, index) {
//     console.log(this.id);
// }, obj);

// function fn() {
//     console.log(this);
// }

// var fn1 = new fn();
// console.log(fn);

// function fn2() {
//     console.log(this);
//     return {
//         name: 'mmm'
//     };
// }

// var fn3 = new fn2();
// console.log(fn3);

// var person = {
//     fav: function () {
//         return this;
//     }
// };

// var p = new person.fav();
// console.log(p);
// console.log(p.constructor === p.fav);

// function fn() {
//     'use strict';
//     console.log(this);
// }

// var color = 'red';
// function showColor() {
//     'use strict';
//     console.log(this);
//     console.log(this.color);
// }

// showColor.call(undefined);

// 深拷贝
// var obj = {
//     name: 'www',
//     age: 23,
//     info: {
//         hobby: ['travel', 'pinao', {
//             a: 1
//         }],
//         career: {
//             techer: 4,
//             engineer: 2,
//         }
//     }
// };
// // ES5深拷贝
// function deepClone(origin, target) {

//     var tar = target || {};

//     var toStr = Object.prototype.toString;
//     var arrType = '[Object Array]';

//     for (var k in origin) {
//         // 判断是对象自己的属性，而不是原型上的
//         if (origin.hasOwnProperty(k)) {
//             if (typeof origin[k] === 'object' && origin[k] !== null) {
//                 tar[k] = toStr.call(origin[k]) === arrType ? [] : {};
//                 // 递归克隆
//                 deepClone(origin[k], tar[k]);
//             } else {
//                 tar[k] = origin[k];
//             }
//         }

//     }

//     return tar;
// }


// ES6深拷贝
// function deepClone(origin, hashMap = new WeakMap()) {
//     // 基础类型判断 null undefined 双等于，如果是undefined，也一定是null 
//     if (origin == undefined || typeof (origin) !== 'object') {
//         return origin;
//     }

//     // 日期
//     if (origin instanceof Date) {
//         return new Date(origin);
//     }

//     // 正则
//     if (origin instanceof RegExp) {
//         return new RegExp(origin);
//     }


//     // 拿到 origin 时,先查 hashMap 里有没有拷贝过,有就直接返回,避免无限递归。
//     if (hashMap.has(origin)) {
//         return hashMap.get(origin);
//     }

//     // 用它自身的构造函数创建同类型的空实例 对象 或 数组
//     const target = new origin.constructor();

//     hashMap.set(origin, target);

//     // {}  []
//     for (let k in origin) {
//         if (origin.hasOwnProperty(k)) {
//             target[k] = deepClone(origin[k], hashMap);
//         }
//     }

//     return target;
// }

// let test1 = {};
// let test2 = {};
// test2.test1 = test1;
// test1.test2 = test2;

// const newObj = deepClone(obj);
// newObj.info.hobby[2].a = 123

// console.log(obj)
// console.log(newObj)

// let timeId;
// const fangdou = () => {
//     if (timeId !== null) {
//         clearTimeout(timeId);
//     }

//     timeId = setTimeout(() => {
//         console.log('防抖');
//         timeId = null;
//     }, 1000);
// };
// const jieliu = () => {
//     if (timeId !== null) {
//         return;
//     }

//     timeId = setTimeout(() => {
//         console.log('节流');
//         timeId = null;
//     }, 1000);
// };


// 回调地狱
// function doSth(t) {
//     return function () {
//         if (--t === 0) {
//             logSth(function () {
//                 logSth2(function () {
//                     logSth3();
//                 });
//             });
//         }
//     };
// }

// let fn = doSth(3);

// fn();
// fn();
// fn();


// Promise
// let promise = new Promise((resolve, reject) => {
//     resolve('承诺实现');

//     reject('承诺失败');
// });

// // 接收一个结果
// promise.then((res) => {
//     console.log(res);

// }).catch((err) => {
//     console.log(err);
// });



// const reducer = (state, action) => {
//     if (typeof action === 'function') {
//         return action(state);
//     }
//     return action;
// };

// const init = (initialValue) => {
//     if (typeof initialValue === 'function') {
//         return initialValue();
//     }
//     return initialValue;
// };
// const useCustomState = (initialValue) => {

//     const [state, dispatch] = useReducer(reducer, initialValue, init);

//     const setState = (newValue) => {
//         dispatch(newValue);
//     };

//     return [state, setState];
// };


// Promise.all
// function all(data, isSetError) {
//     return new Promise((resolve, reject) => {
//         if (isSetError) {
//             return reject('错误');
//         }

//         resolve(data);
//     });
// }

// Promise.all([all(1, false), all(2, false)]).then((res) => {
//     console.log(res);
// }).catch((error) => {
//     console.log(error);
// });

// all(1, false).then((res) => {
//     console.log(res);
//     // return Promise.resolve('成功啦');
//     // return new Promise((resolve, reject) => { resolve('成功啦'); });
//     return Promise.reject('失败啦');
// }).then((res) => {
//     console.log(res);
// }).catch((error) => {
//     console.log(error);
// });

//  Promise.race()
// function getImg() {
//     return new Promise((resolve, reject) => {
//         const oImg = new Image();

//         oImg.onload = function () {
//             resolve(oImg);
//         };

//         oImg.src = '此处需要一个超大图片的url';

//     });
// }

// function timeout() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             reject('图片请求超时');
//         }, 1000);
//     });
// }

// Promise.race([getImg(), timeout()]).then((res) => {
//     console.log(res);
// }).catch((error) => {
//     console.log(error);
// });

// async await
// function getData() {
//     return new Promise((Resolve, reject) => {
//         reject('失败了');
//     });
// }

// async function logData() {
//     const res = await getData();
//     console.log(res);
// }

// logData();


// 手写Promise
const PENDING = 'PENDING';
const FULFILLED = 'FULFILLED';
const REJECTED = 'REJECTED';

const resolvePromise = (promise2, x, resolve, reject) => {
    // 同一个引用 例如let promise2 然后 return promise2 就会报错
    if (promise2 === x) {
        return reject(new TypeError('TypeError'))
    }

    // 判断是否被调用过，用于处理在then中resolve()和reject()都出现的情况
    let called = false
    
    
    // null的typeof也是object
    // 通过这个判断，可以判断x可能为promise，对象，方法
    if ((typeof x === 'object' && x !== null) || typeof x === 'function') {
       try {
         // 用then去判断x是不是proimise，因为promise下面有then方法
         let then = x.then

         // 这就是一个promise
           if (typeof then === 'function') {
            //  把this指向改为x，指向这个新Promise实例
               then.call(x, (y) => {
                if (called) {
                  return
                }
                called = true
                   
                resolvePromise(promise2, y, resolve, reject)
                   
                   
               }, (r) => {
                if (called) {
                    return
                }
                   
                called = true
                   
                reject(r)
             })
         } else { // 不是promise
             resolve(x)
         }
       } catch (error) {
        if (called) {
            return
        }
           
        called = true
           
        reject(error)
       }
    } else { // x是普通值
        resolve(x)
    }


}

class MyPromise {
    constructor(executor) {
        this.status = PENDING;
        this.value = undefined;
        this.reason = undefined;

        this.onFulfilledCallback = [];
        this.onRejectedCallback = [];

        const resolve = (value) => {
            if (this.status === PENDING) {
                this.status = FULFILLED;
                this.value = value;

                // 发布
                this.onFulfilledCallback.forEach((fn) => fn());
            }
        };

        const reject = (reason) => {
            if (this.status === PENDING) {
                this.status = REJECTED;
                this.reason = reason;

                // 发布
                this.onRejectedCallback.forEach((fn) => fn());
            }
        };

        try {
            executor(resolve, reject);
        } catch (e) {
            reject(e);
        }

    }

    // x 可能为promise 也可能为普通值
    then(onFulfilled, onRejected) {

        // 为了处理一直.then().then().then().then()这种穿透情况，因为then中没有参数，所以需要给onFulfilled和onRejected一个默认值
        onFulfilled = typeof onFulfilled === 'function' ? onFulfilled : (value) => value
        onRejected = typeof onRejected === 'function' ? onRejected : (reason) => { throw reason; }

        

        let promise2 = new MyPromise((resolve, reject) => {

            if (this.status === FULFILLED) {
               setTimeout(() => {
                try {
                    let x = onFulfilled(this.value);
                    resolvePromise(promise2, x, resolve, reject)
                    
                } catch (error) {
                    reject(error)
                }
               }, 0);
            }

            if (this.status === REJECTED) {
                setTimeout(() => {
                    try {
                     let x = onRejected(this.reason);
                     resolvePromise(promise2, x, resolve, reject)

                    } catch (error) {
                        reject(error)
                    }  
                }, 0);
                
            }


            // 为了解决promise中的异步行为，例如setTimeout
            if (this.status === PENDING) {
                // 订阅
                this.onFulfilledCallback.push(() => {
                    try {
                        let x = onFulfilled(this.value);
                    } catch (error) {
                        reject(error)
                    }
                });

                this.onRejectedCallback.push(() => {
                    try {
                        let x = onRejected(this.reason);
                    } catch (error) {
                        reject(error)
                    }
                });
            }
        })
        return promise2
    }
    // catch本身就是then的语法糖
    catch(errorCallback) {
        return this.then(null, errorCallback)
    }
}




// let promise = new Promise((resolve, reject) => {
//     resolve('first resovle');
// });

// 普通值
// promise.then((value) => {
//     return value;
// }).then((value) => [
//     console.log(value) // first resovle
// ]);

// promise.then((value) => {
//     return value; // 普通值
// }).then((value) => {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             // resolve(value);
//             reject('ERROR');
//         }, 2000);
//     });
// }).then((value) => {
//     // console.log(value); // first resovle
// }, (reason) => {
//     console.log(reason); // ERROR

//     // 默认return一个undefined
// })
//     // then走了失败的回调函数后，再走then
//     .then((value) => {
//         console.log(value); // undefined

//         // then中throw一个error
//         throw new Error('NEWERROR');
//     }).then((value) => {
//         console.log(value); // 不走这里
//     },
//         // (reason) => {
//         // console.log(reason); // NEWERROR
//         // }

//         // 用catch捕获异常
//     ).catch((err) => {
//         console.log(err); // NEWERROR
//     }).then((value) => {
//         console.log(value); // NEWERROR
//     });


// let promise2 = promise.then((value) => {
//     //  return 第一次返回的新Promise的结果
// }).then((value) => {
//      //  return 第二次返回的新Promise的结果
// })
 
// let promise2 = promise.then((value) => {
//     //  return 第一次返回的新Promise的结果
// })

// // 此处的promise是第一次then返回的新Promise结果
// promise2.then((value) => {
    
// })



