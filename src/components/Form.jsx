function Form() {
    return (
        <form>
            <label for="LinkName">Link Name: </label>
            <input type="text" id="linkName" name="linkName" value=""/> 
            <br />
            <br />

            <label for="URL">URL: </label>
            <input type="text" id="linkURL" name="linkURL" value=""/>
            <br />
            <br />

            <input type="submit"value="Submit"></input>
        </form>
    )
}
export default Form 