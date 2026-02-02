import { useState, useEffect, Fragment } from "react";
/*
    기본 :
        일반 변수 = 지역 변수
            let / const ... 변경해도 HTML에 반영 안됨
        useState = 변경시에는 HTML에 바로 반영 된다

        class App4 extends React.Component {
            state = {
            }
            componentDidMount() {
            }
        }

        ==>
        Vue.createApp({
            data() {
                return {
                    변수 ==> HTML에 반영되는 데이터 모음
                }
            },
            mounted() {

            }
        })

        function App4() {

        }
 */

/*
    const [data, setData] = useState<Movie>({
        name : '',
        score : 0
    })
    객체 초기화

    const [data, setData] = useState<number>(0)
    const [data, setData] = useState<string>('')

    const [page, setPage] = useState<number>(1)
    const [fd, setFd] = useState<number>('마포')
    const [total, setTotal] = useState(number>(0)

    const [data, setData] = useState<Movie[]>()

    => 생성자
        useEffect

 */
type Movie = {
    name: string;
    score: number;
};

function App4() {
    const [data, setData] = useState<Movie>({
        name: '',
        score: 0
    });

    useEffect(() => {
        // mounted
        setData({
            name: '심청전',
            score: 4.7
        });
    }, []);


}

export default App4;


