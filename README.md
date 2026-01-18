1. Why the type of null is an object?
=> It’s a historical bug in JavaScript that was never fixed for backward compatibility.
=> In the first implementation of JavaScript, values were stored with a type tag. The tag for objects was 0. null was represented as a null pointer, which also had the tag 0. So typeof null incorrectly returned "object".
=> This mistake became part of the language, and fixing it would break a lot of existing code, so it remains for compatibility.

2. Promise APIs
JavaScript provides Promise APIs like all, allSettled, race, any, resolve, and reject to handle multiple asynchronous operations and control their execution flow.
In JavaScript, the main Promise APIs (static methods) are:

a. Promise.all()
Runs multiple promises in parallel.
Resolves when all succeed.
Rejects if any one fails.

b. Promise.allSettled()
Runs all promises.
Resolves when all are completed (success or failure).
Returns status of each (fulfilled / rejected).

c. Promise.race()
Resolves or rejects as soon as the first promise settles (success or failure).

d. Promise.any()
Resolves as soon as the first promise fulfills.
Rejects only if all promises fail.

e. Promise.resolve()
Returns a resolved promise with a given value.

f. Promise.reject()
Returns a rejected promise with a given reason.
