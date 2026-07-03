// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract ArrayReturnDemo {

    // The array we will store data in.
    uint[] public numbers;

    // STEP 1: put some data into the array.
    // Call addNumber(10), then addNumber(20), then addNumber(30).
    function addNumber(uint _number) public {
        numbers.push(_number);
    }

    // STEP 2: return / read / show the WHOLE array.
    // The key part is: returns (uint[] memory)
    // Call getNumbers() and you get back [10, 20, 30].
    function getNumbers() public view returns (uint[] memory) {
        return numbers;
    }
}
