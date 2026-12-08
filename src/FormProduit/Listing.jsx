
export default function Listing({products}){
    
    return(<>
    <table border={1}>
        <thead>
            <tr>
                <th>code</th>
                <th>name</th>
                <th>prix</th>
                <th>qualtiy</th>
            </tr>
        </thead>
        <tbody>
            {products.map((p,index)=>(
                <tr key={index}>
                    <td>{p.code}</td>
                    <td>{p.name}</td>
                    <td>{p.prix}</td>
                    <td>{p.quality}</td>

                </tr>
            )
            )}
        </tbody>
    </table>
    </>)

}

