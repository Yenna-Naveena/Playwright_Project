import { test, expect } from '@playwright/test';


test('test DELETE request',async ({request})=>{
    const response = await request.delete('https://jsonplaceholder.typicode.com/todos/1');
    expect(response.ok()).toBeTruthy();
});

test('test PUT request',async ({request})=>{
    const response = await request.put('https://jsonplaceholder.typicode.com/todos/1',{
        data:{
            title: 'foo',
            userId: 1,
            completed: false
        }
    });
    expect(response.ok()).toBeTruthy();
});

test('API POST request',async ({request})=>{
    const response = await request.post('https://jsonplaceholder.typicode.com/todos',{
        data:{
            title: 'foo',
            userId: 1,
            completed: false
        }
    });
    expect(response.ok()).toBeTruthy();
});

test('API GET request', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/todos/1');
    expect(response.ok()).toBeTruthy();
    const responseBody = await response.json();
    expect(responseBody).toEqual({
        userId: 1,
        id: 1,
        title: 'delectus aut autem',
        completed: false
    });
});