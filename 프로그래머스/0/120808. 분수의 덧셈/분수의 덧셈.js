function solution(numer1, denom1, numer2, denom2) {
    var answer = [];
    
    answer.push(numer1 * denom2 + numer2 * denom1);
    answer.push(denom1 * denom2);   
    
    let a = answer[0];
    let b = answer[1];

    while (b !== 0) {
        // 1. 나머지 구하기
        let temp = a % b;

        // 2. a에 기존 b 옮기기
        a = b;

        // 3. b에 나머지 넣기
        b = temp;
    }

    // 최대공약수는 a에 남아 있음
    answer[0] = answer[0] / a;
    answer[1] = answer[1] / a;
    
    return answer;
}