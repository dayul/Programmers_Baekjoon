function solution(participant, completion) {
    var answer = '';
    
    const p = new Map();
    // 동명이인이 있을 수도 있으므로, 명수까지 체크
    for(const name of participant) {
      p.set(name, (p.get(name) ?? 0) + 1);
    }

    // 완주자가 나오면 빼기
    for(const name of completion) {
      p.set(name, p.get(name) - 1);
    }

    // 완주하지 못한 선수 확인하기
    for(const name of participant) {
      if(p.get(name) !== 0) {
        answer = name;
        return answer;
      }
    }
}